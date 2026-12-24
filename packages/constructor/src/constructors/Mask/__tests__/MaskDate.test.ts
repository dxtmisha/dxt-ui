import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { Datetime, ErrorCenter, type GeoDate, ServerStorage } from '@dxtmisha/functional'
import { MaskDate } from '../MaskDate'
import type { MaskType } from '../MaskType'
import type { MaskProps } from '../props'
import type { FieldMaskItem, FieldMasks, FieldPatternElement, FieldPatternList } from '../../../types/fieldTypes'

/**
 * Helper for creating strictly typed FieldMasks test fixtures.
 *
 * Вспомогательная функция для создания строго типизированных фикстур FieldMasks.
 * @param values group values map / карта значений групп
 * @returns typed FieldMasks object / типизированный объект FieldMasks
 */
function createMaskGroups(values: Record<string, string>): FieldMasks {
  const result: FieldMasks = {}

  for (const [groupName, groupValue] of Object.entries(values)) {
    const item: FieldMaskItem = {
      group: groupName,
      value: groupValue,
      maxLength: groupValue.length,
      full: true,
      end: false,
      chars: groupValue.split('')
    }

    result[groupName] = item
  }

  return result
}

describe('MaskDate', () => {
  let mockProps: MaskProps
  let mockType: MaskType
  let currentDateType: GeoDate
  let maskDate: MaskDate

  beforeEach(() => {
    ServerStorage.reset()
    const request: Record<string, unknown> = {}
    ServerStorage.init(() => request)

    currentDateType = 'date'
    mockProps = {
      language: 'en-US'
    }

    mockType = {
      getByDate: vi.fn(() => currentDateType)
    } as unknown as MaskType

    maskDate = new MaskDate(mockProps, () => mockType)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    ServerStorage.reset()
  })

  describe('Standard functional requirements (Happy path & Types)', () => {
    it('should preserve exact return types across public API', () => {
      expectTypeOf(maskDate.mask).toEqualTypeOf<string[]>()
      expectTypeOf(maskDate.getDatetime()).toEqualTypeOf<Datetime>()
      expectTypeOf(maskDate.getPattern()).toEqualTypeOf<FieldPatternList>()
      expectTypeOf(maskDate.getSpecialDate()).toEqualTypeOf<string[]>()
      expectTypeOf(maskDate.getSpecialFull()).toEqualTypeOf<string[]>()
      expectTypeOf(maskDate.getValue()).toEqualTypeOf<string>()
      expectTypeOf(maskDate.getValueStandard({})).toEqualTypeOf<string>()
      expectTypeOf(maskDate.getValueStandardFull({})).toEqualTypeOf<string>()
      expectTypeOf(maskDate.getView('Y')).toEqualTypeOf<string | undefined>()
    })

    it('should return date and full date-time special character groups', () => {
      expect(maskDate.getSpecialDate()).toEqual(['Y', 'M', 'D'])
      expect(maskDate.getSpecialFull()).toEqual(['Y', 'M', 'D', 'h', 'm', 's'])
    })

    it('should return display view symbols and safely ignore unknown or prototype keys', () => {
      expect(maskDate.getView('Y')).toBe('y')
      expect(maskDate.getView('M')).toBe('m')
      expect(maskDate.getView('D')).toBe('d')
      expect(maskDate.getView('h')).toBe('h')
      expect(maskDate.getView('m')).toBe('m')
      expect(maskDate.getView('s')).toBe('s')
      expect(maskDate.getView('unknown')).toBeUndefined()
      expect(maskDate.getView('toString')).toBeUndefined()
      expect(maskDate.getView('constructor')).toBeUndefined()
      expect(maskDate.getView('__proto__')).toBeUndefined()
    })

    it('should generate locale-specific mask arrays with 24-hour time tokens', () => {
      currentDateType = 'date'
      expect(maskDate.mask.join('')).toBe('MM/DD/YYYY')

      mockProps.language = 'ru-RU'
      expect(maskDate.mask.join('')).toBe('DD.MM.YYYY')

      mockProps.language = 'en-US'
      currentDateType = 'datetime'
      const datetimeMask = maskDate.mask.join('')
      expect(datetimeMask).toContain('MM/DD/YYYY')
      expect(datetimeMask).toContain('hh:mm')
      expect(datetimeMask).not.toMatch(/AM|PM/i)
    })

    it.each([
      { language: 'ar-EG', expectedMask: 'DD\u200F/MM\u200F/YYYY', expectedValue: '23\u200F/09\u200F/2026' },
      { language: 'ar-SA', expectedMask: 'DD\u200F/MM\u200F/YYYY', expectedValue: '23\u200F/09\u200F/2026' },
      { language: 'fa-IR', expectedMask: 'YYYY/MM/DD', expectedValue: '2026/09/23' },
      { language: 'bn-BD', expectedMask: 'DD/MM/YYYY', expectedValue: '23/09/2026' },
      { language: 'th-TH', expectedMask: 'DD/MM/YYYY', expectedValue: '23/09/2026' }
    ])(
      'should generate editable mask tokens and ASCII Gregorian values for $language',
      ({ language, expectedMask, expectedValue }) => {
        currentDateType = 'date'
        mockProps.language = language

        expect(maskDate.mask.join('')).toBe(expectedMask)
        expect(maskDate.getValue('2026-09-23')).toBe(expectedValue)
      }
    )

    it('should create 24-hour Datetime instances and preserve 24-hour times in getValue() for 12-hour locales', () => {
      mockProps.language = 'en-US'
      currentDateType = 'datetime'

      const datetime = maskDate.getDatetime('2026-09-23T14:30:00')
      expect(datetime.getHour24()).toBe(true)

      const afternoonValue = maskDate.getValue('2026-09-23T14:30:00')
      expect(afternoonValue).toContain('09/23/2026')
      expect(afternoonValue).toContain('14:30')
      expect(afternoonValue).not.toMatch(/AM|PM/i)

      const midnightValue = maskDate.getValue('2026-09-23T00:30:00')
      expect(midnightValue).toContain('09/23/2026')
      expect(midnightValue).toContain('00:30')
      expect(midnightValue).not.toMatch(/AM|PM/i)
    })

    it('should provide isolated cloned pattern objects across calls', () => {
      const firstPattern = maskDate.getPattern()
      const secondPattern = maskDate.getPattern()

      expect(firstPattern.Y).toBe('[0-9]{4}')
      expect(typeof firstPattern.M).toBe('object')
      expect(typeof firstPattern.D).toBe('function')
      expect(typeof firstPattern.h).toBe('object')
      expect(typeof firstPattern.m).toBe('object')
      expect(typeof firstPattern.s).toBe('object')

      expect(firstPattern).not.toBe(secondPattern)
      expect(firstPattern.M).not.toBe(secondPattern.M)
      expect(firstPattern.h).not.toBe(secondPattern.h)

      ;(firstPattern.M as FieldPatternElement).max = '99'
      expect((secondPattern.M as FieldPatternElement).max).toBe('12')
    })
  })

  describe('Dynamic day validation (PATTERN_FOR_DATE.D) and partial input resilience', () => {
    it('should compute accurate max days for leap years, non-leap years, and 30/31-day months', () => {
      const pattern = maskDate.getPattern()
      const resolveDayPattern = pattern.D as (item?: FieldMasks) => FieldPatternElement

      expect(resolveDayPattern(createMaskGroups({ Y: '2024', M: '02' }))).toEqual({
        type: 'number',
        min: '1',
        max: '29'
      })

      expect(resolveDayPattern(createMaskGroups({ Y: '2023', M: '02' }))).toEqual({
        type: 'number',
        min: '1',
        max: '28'
      })

      expect(resolveDayPattern(createMaskGroups({ Y: '2023', M: '04' })).max).toBe('30')
      expect(resolveDayPattern(createMaskGroups({ Y: '2023', M: '01' })).max).toBe('31')
      expect(resolveDayPattern(createMaskGroups({ Y: '', M: '02' })).max).toBe('29')
      expect(resolveDayPattern(undefined).max).toBe('31')
    })

    it('should handle partial years, deleted placeholders, and invalid months without NaN or ErrorCenter errors', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on')
      const pattern = maskDate.getPattern()
      const resolveDayPattern = pattern.D as (item?: FieldMasks) => FieldPatternElement

      expect(resolveDayPattern(createMaskGroups({ Y: '2', M: '02' })).max).toBe('29')
      expect(resolveDayPattern(createMaskGroups({ Y: '20', M: '02' })).max).toBe('29')
      expect(resolveDayPattern(createMaskGroups({ Y: '202', M: '02' })).max).toBe('29')
      expect(resolveDayPattern(createMaskGroups({ Y: '20~4', M: '02' })).max).toBe('29')
      expect(resolveDayPattern(createMaskGroups({ Y: 'abcd', M: '04' })).max).toBe('30')

      expect(resolveDayPattern(createMaskGroups({ Y: '2023', M: '0' })).max).toBe('31')
      expect(resolveDayPattern(createMaskGroups({ Y: '2023', M: '13' })).max).toBe('31')
      expect(resolveDayPattern(createMaskGroups({ Y: '2023', M: '2.5' })).max).toBe('31')
      expect(resolveDayPattern(createMaskGroups({ Y: '2023', M: 'ab' })).max).toBe('31')

      expect(errorSpy).not.toHaveBeenCalled()
    })
  })

  describe('Standard ISO formatting and calendar rollover validation', () => {
    it('should assemble full raw ISO strings and apply safe defaults for omitted groups', () => {
      expect(maskDate.getValueStandardFull(createMaskGroups({
        Y: '2026',
        M: '09',
        D: '23',
        h: '14',
        m: '30',
        s: '05'
      }))).toBe('2026-09-23T14:30:05')

      expect(maskDate.getValueStandardFull(createMaskGroups({
        Y: '2024',
        M: '02',
        D: '29'
      }))).toBe('2024-02-29T00:00:00')

      expect(maskDate.getValueStandardFull({})).toBe('2000-01-01T00:00:00')
    })

    it('should reject invalid calendar dates, out-of-range times, and incomplete years instead of rolling over', () => {
      expect(maskDate.getValueStandardFull(createMaskGroups({ Y: '2023', M: '02', D: '29' }))).toBe('')
      expect(maskDate.getValueStandardFull(createMaskGroups({ Y: '2023', M: '02', D: '30' }))).toBe('')
      expect(maskDate.getValueStandardFull(createMaskGroups({ Y: '2023', M: '04', D: '31' }))).toBe('')
      expect(maskDate.getValueStandardFull(createMaskGroups({ Y: '2023', M: '13', D: '01' }))).toBe('')
      expect(maskDate.getValueStandardFull(createMaskGroups({ Y: '202', M: '02', D: '15' }))).toBe('')

      expect(maskDate.getValueStandardFull(createMaskGroups({ h: '24', m: '00', s: '00' }))).toBe('')
      expect(maskDate.getValueStandardFull(createMaskGroups({ h: '23', m: '60', s: '00' }))).toBe('')
      expect(maskDate.getValueStandardFull(createMaskGroups({ h: '23', m: '59', s: '60' }))).toBe('')

      expect(maskDate.getValueStandard(createMaskGroups({ Y: '2023', M: '02', D: '30' }))).toBe('')
    })

    it('should return standardized value matching active GeoDate type via getValueStandard()', () => {
      currentDateType = 'date'
      expect(maskDate.getValueStandard(createMaskGroups({
        Y: '2026',
        M: '09',
        D: '23'
      }))).toBe('2026-09-23')

      currentDateType = 'datetime'
      expect(maskDate.getValueStandard(createMaskGroups({
        Y: '2026',
        M: '09',
        D: '23',
        h: '14',
        m: '30'
      }))).toBe('2026-09-23T14:30:00')

      currentDateType = 'time'
      expect(maskDate.getValueStandard(createMaskGroups({
        h: '08',
        m: '05',
        s: '09'
      }))).toBe('08:05:09')
    })

    it.each<
      {
        type: GeoDate
        groups: Record<string, string>
        expectedStandard: string
        expectedDisplay: string
      }
    >([
      {
        type: 'full' as GeoDate,
        groups: { Y: '2026', M: '09', D: '23', h: '14', m: '30', s: '05' },
        expectedStandard: '2026-09-23T14:30:05',
        expectedDisplay: '09/23/2026, 14:30:05'
      },
      {
        type: 'datetime' as GeoDate,
        groups: { Y: '2026', M: '09', D: '23', h: '14', m: '30' },
        expectedStandard: '2026-09-23T14:30:00',
        expectedDisplay: '09/23/2026, 14:30'
      },
      {
        type: 'date' as GeoDate,
        groups: { Y: '2026', M: '09', D: '23' },
        expectedStandard: '2026-09-23',
        expectedDisplay: '09/23/2026'
      },
      {
        type: 'year-month' as GeoDate,
        groups: { Y: '2026', M: '09' },
        expectedStandard: '2026-09',
        expectedDisplay: '09/2026'
      },
      {
        type: 'year' as GeoDate,
        groups: { Y: '2026' },
        expectedStandard: '2026',
        expectedDisplay: '2026'
      },
      {
        type: 'month' as GeoDate,
        groups: { M: '09' },
        expectedStandard: '09',
        expectedDisplay: '09'
      },
      {
        type: 'day' as GeoDate,
        groups: { D: '23' },
        expectedStandard: '23',
        expectedDisplay: '23'
      },
      {
        type: 'day-month' as GeoDate,
        groups: { M: '09', D: '23' },
        expectedStandard: '09-23',
        expectedDisplay: '09/23'
      },
      {
        type: 'day-month' as GeoDate,
        groups: { M: '02', D: '29' },
        expectedStandard: '02-29',
        expectedDisplay: '02/29'
      },
      {
        type: 'time' as GeoDate,
        groups: { h: '14', m: '30', s: '05' },
        expectedStandard: '14:30:05',
        expectedDisplay: '14:30:05'
      },
      {
        type: 'hour-minute' as GeoDate,
        groups: { h: '14', m: '30' },
        expectedStandard: '14:30',
        expectedDisplay: '14:30'
      },
      {
        type: 'hour' as GeoDate,
        groups: { h: '14' },
        expectedStandard: '14',
        expectedDisplay: '14'
      },
      {
        type: 'minute' as GeoDate,
        groups: { m: '30' },
        expectedStandard: '30',
        expectedDisplay: '30'
      },
      {
        type: 'second' as GeoDate,
        groups: { s: '05' },
        expectedStandard: '05',
        expectedDisplay: '05'
      }
    ])(
      'should round-trip getValueStandard() <-> getValue() for $type ($expectedStandard) without ErrorCenter errors',
      ({ type, groups, expectedStandard, expectedDisplay }) => {
        const errorSpy = vi.spyOn(ErrorCenter, 'on')
        currentDateType = type
        mockProps.language = 'en-US'

        const standardValue = maskDate.getValueStandard(createMaskGroups(groups))
        expect(standardValue).toBe(expectedStandard)
        expect(maskDate.getValue(standardValue)).toBe(expectedDisplay)
        expect(errorSpy).not.toHaveBeenCalled()
      }
    )

    it('should preserve locale formatting on short GeoDate values and still reject out-of-range values', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const errorSpy = vi.spyOn(ErrorCenter, 'on')
      currentDateType = 'day-month'
      mockProps.language = 'ru-RU'
      expect(maskDate.getValue('09-23')).toBe('23.09')

      currentDateType = 'year'
      mockProps.language = 'en-US'
      expect(maskDate.getValue('0000')).toBe('0000')
      expect(errorSpy).not.toHaveBeenCalled()

      currentDateType = 'month'
      expect(maskDate.getValue('13')).toBe('Invalid Date')
      expect(maskDate.getValue('')).toBe('Invalid Date')
      expect(errorSpy).toHaveBeenCalledTimes(2)
      expect(consoleErrorSpy).toHaveBeenCalled()
    })
  })

  describe('Instance isolation', () => {
    it('should keep locale and date type configuration isolated across separate instances', () => {
      const usMaskDate = new MaskDate(
        { language: 'en-US' },
        () => ({ getByDate: () => 'date' }) as unknown as MaskType
      )
      const ruMaskDate = new MaskDate(
        { language: 'ru-RU' },
        () => ({ getByDate: () => 'date' }) as unknown as MaskType
      )

      expect(usMaskDate.mask.join('')).toBe('MM/DD/YYYY')
      expect(ruMaskDate.mask.join('')).toBe('DD.MM.YYYY')
    })
  })
})
