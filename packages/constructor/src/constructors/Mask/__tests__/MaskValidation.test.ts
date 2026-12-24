import './testWarnings'
import { describe, it, expect, expectTypeOf, vi, beforeEach } from 'vitest'
import { computed, effectScope, nextTick, ref, watch, type ComputedRef } from 'vue'
import { MaskValidation } from '../MaskValidation'
import type { FieldInputCheckInclude } from '../../../classes/Field/FieldInputCheckInclude'
import type { MaskPattern } from '../MaskPattern'
import type { MaskValue } from '../MaskValue'
import {
  FIELD_GROUP_DEFAULT,
  type FieldInputCheckListInclude,
  type FieldMaskItem,
  type FieldMasks,
  type FieldValidationItem
} from '../../../types/fieldTypes'

const createMaskGroup = (
  group: string,
  value: string,
  full = true
): FieldMaskItem => ({
  group,
  value,
  maxLength: value.length,
  full,
  end: full,
  chars: value.split('')
})

const createCheckMock = (
  group: string,
  handler: (value: string) => FieldValidationItem
): FieldInputCheckInclude => ({
  group,
  check: vi.fn(handler)
}) as unknown as FieldInputCheckInclude

const createHarness = (
  initialOptions: {
    patternItems?: FieldInputCheckListInclude
    hasGlobalCheck?: boolean
    groups?: FieldMasks
    formattedValue?: string
    isFull?: boolean
  } = {}
) => {
  const defaultNumCheck = createCheckMock('num', (value: string) => {
    if (value === '99') {
      return {
        group: 'num',
        status: false,
        validationMessage: 'Invalid number',
        value
      }
    }

    return {
      group: 'num',
      status: true,
      value
    }
  })

  const patternItems = ref<FieldInputCheckListInclude>(
    initialOptions.patternItems ?? { num: defaultNumCheck }
  )
  const hasGlobalCheck = ref(initialOptions.hasGlobalCheck ?? false)
  const groups = ref<FieldMasks>(
    initialOptions.groups ?? { num: createMaskGroup('num', '10', true) }
  )
  const formattedValue = ref(initialOptions.formattedValue ?? '10')
  const isFull = ref(initialOptions.isFull ?? true)

  const patternMock = {
    item: computed(() => patternItems.value),
    isCheck: () => hasGlobalCheck.value,
    getInput: (groupName: string = FIELD_GROUP_DEFAULT) => patternItems.value[groupName]
  } as unknown as MaskPattern

  const valueMock = {
    getInfoItem: (groupName: string) => groups.value[groupName],
    item: computed(() => formattedValue.value),
    isFull: computed(() => isFull.value),
    getForCheck: (): FieldMaskItem => createMaskGroup(
      FIELD_GROUP_DEFAULT,
      formattedValue.value,
      isFull.value
    )
  } as unknown as MaskValue

  const instance = new MaskValidation(
    () => patternMock,
    () => valueMock
  )

  return {
    instance,
    patternItems,
    hasGlobalCheck,
    groups,
    formattedValue,
    isFull
  }
}

describe('MaskValidation', () => {
  let harness: ReturnType<typeof createHarness>

  beforeEach(() => {
    harness = createHarness()
  })

  it('should return valid full result when all groups pass validation', () => {
    expect(harness.instance.item.value).toEqual({
      status: true,
      value: '10',
      isFull: true
    })
    expect(harness.instance.checkValidity()).toBe(true)
    expect(harness.instance.isError('num')).toBe(false)
  })

  it('should return valid partial result when value is not full and skip global check', () => {
    const globalCheckSpy = vi.fn((): FieldValidationItem => ({
      group: FIELD_GROUP_DEFAULT,
      status: false,
      value: '1'
    }))

    harness.isFull.value = false
    harness.formattedValue.value = '1'
    harness.groups.value = { num: createMaskGroup('num', '1', false) }
    harness.hasGlobalCheck.value = true
    harness.patternItems.value = {
      ...harness.patternItems.value,
      [FIELD_GROUP_DEFAULT]: {
        group: FIELD_GROUP_DEFAULT,
        check: globalCheckSpy
      } as unknown as FieldInputCheckInclude
    }

    expect(harness.instance.item.value).toEqual({
      status: true,
      value: '1',
      isFull: false
    })
    expect(harness.instance.checkValidity()).toBe(true)
    expect(harness.instance.isError('num')).toBe(false)
    expect(globalCheckSpy).not.toHaveBeenCalled()
  })

  it('should detect group validation error, override value with full formatted item, and flag only that group', () => {
    harness.groups.value = { num: createMaskGroup('num', '99', true) }
    harness.formattedValue.value = 'prefix-99'

    expect(harness.instance.item.value).toEqual({
      group: 'num',
      status: false,
      validationMessage: 'Invalid number',
      value: 'prefix-99',
      isFull: false
    })
    expect(harness.instance.checkValidity()).toBe(false)
    expect(harness.instance.isError('num')).toBe(true)
    expect(harness.instance.isError('other')).toBe(false)
  })

  it('should skip group check when group is not yet full or missing in value.info', () => {
    harness.groups.value = { num: createMaskGroup('num', '99', false) }
    harness.isFull.value = false

    expect(harness.instance.checkValidity()).toBe(true)
    expect(harness.instance.isError('num')).toBe(false)

    harness.groups.value = {}
    expect(harness.instance.checkValidity()).toBe(true)
  })

  it('should run global check when full and isCheck() is true, flagging all groups on global error', () => {
    const globalCheck = createCheckMock(FIELD_GROUP_DEFAULT, (value: string) => ({
      group: FIELD_GROUP_DEFAULT,
      status: value === '10',
      validationMessage: value === '10' ? '' : 'Global mismatch',
      value
    }))

    harness.hasGlobalCheck.value = true
    harness.patternItems.value = {
      ...harness.patternItems.value,
      [FIELD_GROUP_DEFAULT]: globalCheck
    }

    expect(harness.instance.item.value).toEqual({
      status: true,
      value: '10',
      isFull: true
    })
    expect(harness.instance.checkValidity()).toBe(true)
    expect(harness.instance.isError('num')).toBe(false)

    harness.formattedValue.value = '20'
    expect(harness.instance.item.value).toEqual({
      group: FIELD_GROUP_DEFAULT,
      status: false,
      validationMessage: 'Global mismatch',
      value: '20',
      isFull: false
    })
    expect(harness.instance.checkValidity()).toBe(false)
    expect(harness.instance.isError('num')).toBe(true)
    expect(harness.instance.isError('any-other-group')).toBe(true)
  })

  it('should tolerate missing global check input even when isCheck() is true', () => {
    harness.hasGlobalCheck.value = true

    expect(harness.instance.item.value).toEqual({
      status: true,
      value: '10',
      isFull: true
    })
    expect(harness.instance.checkValidity()).toBe(true)
  })

  it('should keep state isolated across separate instances', () => {
    const validInstance = createHarness({
      groups: { num: createMaskGroup('num', '10', true) },
      formattedValue: '10'
    })
    const invalidInstance = createHarness({
      groups: { num: createMaskGroup('num', '99', true) },
      formattedValue: '99'
    })

    expect(validInstance.instance.checkValidity()).toBe(true)
    expect(invalidInstance.instance.checkValidity()).toBe(false)
    expect(validInstance.instance.isError('num')).toBe(false)
    expect(invalidInstance.instance.isError('num')).toBe(true)
  })

  it('should match public TypeScript property and method signatures', () => {
    expectTypeOf(harness.instance.item).toEqualTypeOf<ComputedRef<FieldValidationItem>>()
    expectTypeOf(harness.instance.isError).returns.toEqualTypeOf<boolean>()
    expectTypeOf(harness.instance.checkValidity).returns.toEqualTypeOf<boolean>()
  })

  it('should reactively track group and global validation inside effectScope and stop cleanly', async () => {
    const scope = effectScope()
    const scopedHarness = createHarness({
      hasGlobalCheck: true,
      patternItems: {
        num: createCheckMock('num', value => ({
          group: 'num',
          status: value !== '99',
          validationMessage: value === '99' ? 'Group error' : '',
          value
        })),
        [FIELD_GROUP_DEFAULT]: createCheckMock(FIELD_GROUP_DEFAULT, value => ({
          group: FIELD_GROUP_DEFAULT,
          status: value === '10',
          validationMessage: value === '10' ? '' : 'Global error',
          value
        }))
      }
    })

    const observed = vi.fn()
    scope.run(() => {
      watch(
        scopedHarness.instance.item,
        (validation) => {
          observed({
            valid: Boolean(validation.status),
            isFull: validation.isFull
          })
        },
        { immediate: true }
      )
    })

    expect(observed).toHaveBeenLastCalledWith({ valid: true, isFull: true })

    scopedHarness.groups.value = { num: createMaskGroup('num', '99', true) }
    scopedHarness.formattedValue.value = '99'
    await nextTick()
    expect(observed).toHaveBeenLastCalledWith({ valid: false, isFull: false })
    const callsBeforeStop = observed.mock.calls.length

    scope.stop()
    scopedHarness.groups.value = { num: createMaskGroup('num', '10', true) }
    scopedHarness.formattedValue.value = '10'
    await nextTick()
    expect(observed).toHaveBeenCalledTimes(callsBeforeStop)
  })
})
