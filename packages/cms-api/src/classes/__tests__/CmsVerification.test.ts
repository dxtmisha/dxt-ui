import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic'
import { CMS_VERIFICATION_ERROR_GROUP } from '../../media/errors/cmsVerificationErrorCauseList'
import { CmsVerification } from '../CmsVerification'

describe('CmsVerification', () => {
  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('isPositiveInteger', () => {
    it('returns true for positive safe integers without reporting an error', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.isPositiveInteger(1)).toBe(true)
      expect(CmsVerification.isPositiveInteger(42, true)).toBe(true)
      expect(CmsVerification.isPositiveInteger(Number.MAX_SAFE_INTEGER, false)).toBe(true)

      const candidate: unknown = 10
      if (CmsVerification.isPositiveInteger(candidate, false)) {
        expectTypeOf(candidate).toEqualTypeOf<number>()
      }

      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('returns false without reporting an error when value is zero, negative, float, unsafe, or non-number and isError is false', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.isPositiveInteger(0, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(-0, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(-1, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(1.5, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(Number.NaN, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(Number.POSITIVE_INFINITY, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(Number.MAX_SAFE_INTEGER + 1, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger('1', false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(null, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger(undefined, false)).toBe(false)
      expect(CmsVerification.isPositiveInteger({}, false)).toBe(false)
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('reports cms-verification:invalidId and throws ErrorCenterError when value is not a positive safe integer and isError is true or omitted', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(() => CmsVerification.isPositiveInteger(0))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.isPositiveInteger(-1, true))
        .toThrow(ErrorCenterError)
      expect(reportSpy).toHaveBeenCalledTimes(2)
      expect(reportSpy).toHaveBeenNthCalledWith(
        1,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidId',
          details: { id: 0 }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        2,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidId',
          details: { id: -1 }
        },
        undefined
      )
    })
  })

  describe('normalizeCode', () => {
    it('trims and returns valid codes without reporting an error', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeCode('  admin  ')).toBe('admin')
      expect(CmsVerification.normalizeCode('\t\nusers:read\r\n', false)).toBe('users:read')
      expect(CmsVerification.normalizeCode('  роль:админ  ')).toBe('роль:админ')
      expect(CmsVerification.normalizeCode('  quản_trị  ')).toBe('quản_trị')
      expectTypeOf(CmsVerification.normalizeCode('admin')).toEqualTypeOf<string>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('returns empty string without reporting an error for invalid codes when isError is false', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeCode('', false)).toBe('')
      expect(CmsVerification.normalizeCode('   ', false)).toBe('')
      expect(CmsVerification.normalizeCode('bad code', false)).toBe('')
      expect(CmsVerification.normalizeCode('bad\tcode', false)).toBe('')
      expect(CmsVerification.normalizeCode('bad\ncode', false)).toBe('')
      expect(CmsVerification.normalizeCode(0, false)).toBe('')
      expect(CmsVerification.normalizeCode(false, false)).toBe('')
      expect(CmsVerification.normalizeCode(null, false)).toBe('')
      expect(CmsVerification.normalizeCode(undefined, false)).toBe('')
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('reports cms-verification:invalidCode via ErrorCenterThrow.on and throws ErrorCenterError for empty or whitespace codes', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(() => CmsVerification.normalizeCode('   '))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeCode('bad code'))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeCode(null))
        .toThrow(ErrorCenterError)

      expect(reportSpy).toHaveBeenNthCalledWith(
        1,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details: { code: '   ' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        2,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details: { code: 'bad code' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        3,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details: { code: null }
        },
        undefined
      )
    })
  })

  describe('normalizeCodes', () => {
    it('trims and returns valid code arrays without mutating input or reporting an error', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')
      const input = Object.freeze(['  admin  ', 'users:read', '  roles:write  ', '  админ  '] as const)

      expect(CmsVerification.normalizeCodes(input)).toEqual(['admin', 'users:read', 'roles:write', 'админ'])
      expect(CmsVerification.normalizeCodes([], true)).toEqual([])
      expect(input).toEqual(['  admin  ', 'users:read', '  roles:write  ', '  админ  '])
      expectTypeOf(CmsVerification.normalizeCodes(input)).toEqualTypeOf<string[]>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('preserves empty string slots when isError is false and filterEmpty is false, and filters them when filterEmpty is true', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')
      const input = ['  admin  ', '   ', 'bad code', 'users:read', 0, false, null, undefined] as const
      const sparseInput = Array.from({ length: 2 })
      delete sparseInput[0]
      sparseInput[1] = '  editor  '

      expect(CmsVerification.normalizeCodes(input, false)).toEqual(['admin', '', '', 'users:read', '', '', '', ''])
      expect(CmsVerification.normalizeCodes(input, false, true)).toEqual(['admin', 'users:read'])
      expect(CmsVerification.normalizeCodes(sparseInput, false)).toEqual(['', 'editor'])
      expect(CmsVerification.normalizeCodes(sparseInput, false, true)).toEqual(['editor'])
      expect(CmsVerification.normalizeCodes(undefined, false)).toEqual([])
      expect(CmsVerification.normalizeCodes(null, false, true)).toEqual([])
      expect(CmsVerification.normalizeCodes('admin', false)).toEqual([])
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('reports cms-verification:invalidCode and throws ErrorCenterError when input is not an array, contains sparse holes, or contains an invalid code', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')
      const sparseInput = Array.from({ length: 2 })
      sparseInput[0] = 'admin'
      delete sparseInput[1]

      expect(() => CmsVerification.normalizeCodes(undefined))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeCodes('admin'))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeCodes(['admin', 'bad code']))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeCodes(sparseInput))
        .toThrow(ErrorCenterError)

      expect(reportSpy).toHaveBeenNthCalledWith(
        1,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details: { code: undefined }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        2,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details: { code: 'admin' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        3,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details: { code: 'bad code' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        4,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details: { code: undefined }
        },
        undefined
      )
    })
  })

  describe('normalizeEmail', () => {
    it('trims, lowercases, and returns valid email addresses without reporting an error', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeEmail('  USER@Example.COM  ')).toBe('user@example.com')
      expect(CmsVerification.normalizeEmail('\t\nTung.Nguyen@Domain.VN\r\n', false)).toBe('tung.nguyen@domain.vn')
      expect(CmsVerification.normalizeEmail('  почта@пример.рф  ')).toBe('почта@пример.рф')
      expectTypeOf(CmsVerification.normalizeEmail('user@example.com')).toEqualTypeOf<string>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('returns empty string without reporting an error for invalid email values when isError is false', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeEmail('', false)).toBe('')
      expect(CmsVerification.normalizeEmail('   ', false)).toBe('')
      expect(CmsVerification.normalizeEmail('not-an-email', false)).toBe('')
      expect(CmsVerification.normalizeEmail('@example.com', false)).toBe('')
      expect(CmsVerification.normalizeEmail('user@', false)).toBe('')
      expect(CmsVerification.normalizeEmail('a@b@c', false)).toBe('')
      expect(CmsVerification.normalizeEmail('bad email@example.com', false)).toBe('')
      expect(CmsVerification.normalizeEmail('user@exa\tmple.com', false)).toBe('')
      expect(CmsVerification.normalizeEmail(0, false)).toBe('')
      expect(CmsVerification.normalizeEmail(false, false)).toBe('')
      expect(CmsVerification.normalizeEmail(null, false)).toBe('')
      expect(CmsVerification.normalizeEmail(undefined, false)).toBe('')
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('reports cms-verification:invalidEmail via ErrorCenterThrow.on and throws ErrorCenterError for invalid emails', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(() => CmsVerification.normalizeEmail('   '))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeEmail('bad@email@example.com'))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeEmail('bad email@example.com'))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeEmail(null))
        .toThrow(ErrorCenterError)

      expect(reportSpy).toHaveBeenNthCalledWith(
        1,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidEmail',
          details: { email: '   ' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        2,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidEmail',
          details: { email: 'bad@email@example.com' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        3,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidEmail',
          details: { email: 'bad email@example.com' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        4,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidEmail',
          details: { email: null }
        },
        undefined
      )
    })
  })

  describe('normalizeMetadata', () => {
    it('clones plain objects, drops undefined values, and strips prototype pollution keys without mutating input', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')
      const dirty = JSON.parse(
        '{"locale":"vi","count":0,"flag":false,"__proto__":{"polluted":true},"constructor":{"polluted":true},"prototype":{"polluted":true}}'
      ) as Record<string, unknown>
      dirty.optional = undefined

      const normalized = CmsVerification.normalizeMetadata(dirty)
      expect(normalized).toEqual({ locale: 'vi', count: 0, flag: false })
      expect(normalized).not.toBe(dirty)
      expect(({} as { polluted?: boolean }).polluted).toBeUndefined()
      expect(Object.prototype.hasOwnProperty.call(normalized, 'optional')).toBe(false)
      expectTypeOf(CmsVerification.normalizeMetadata<{ locale?: string }>(dirty)).toEqualTypeOf<{ locale?: string }>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('returns empty object for non-object, array, null, or undefined inputs', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeMetadata()).toEqual({})
      expect(CmsVerification.normalizeMetadata(null)).toEqual({})
      expect(CmsVerification.normalizeMetadata(['a', 'b'])).toEqual({})
      expect(CmsVerification.normalizeMetadata('text')).toEqual({})
      expect(CmsVerification.normalizeMetadata(123)).toEqual({})
      expect(reportSpy).not.toHaveBeenCalled()
    })
  })

  describe('normalizeName', () => {
    it('trims and returns valid names without reporting an error', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeName('  Admin Role  ')).toBe('Admin Role')
      expect(CmsVerification.normalizeName('  Администратор / Quản trị viên 🚀  ')).toBe('Администратор / Quản trị viên 🚀')
      expect(CmsVerification.normalizeName('Read Users', true, false)).toBe('Read Users')
      expect(CmsVerification.normalizeName('Read Users', false)).toBe('Read Users')
      expectTypeOf(CmsVerification.normalizeName('Admin')).toEqualTypeOf<string>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('returns empty string without reporting an error for invalid names when isError is false', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeName('   ', true, false)).toBe('')
      expect(CmsVerification.normalizeName('', true, false)).toBe('')
      expect(CmsVerification.normalizeName(undefined, true, false)).toBe('')
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('returns empty string without reporting an error when isRequired is false', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeName('   ', false)).toBe('')
      expect(CmsVerification.normalizeName('', false)).toBe('')
      expect(CmsVerification.normalizeName(null, false)).toBe('')
      expect(CmsVerification.normalizeName(undefined, false)).toBe('')
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('reports cms-verification:invalidName via ErrorCenterThrow.on and throws ErrorCenterError for empty or non-string names', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(() => CmsVerification.normalizeName('   '))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeName(''))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeName(undefined))
        .toThrow(ErrorCenterError)

      expect(reportSpy).toHaveBeenNthCalledWith(
        1,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidName',
          details: { name: '   ' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        2,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidName',
          details: { name: '' }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        3,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidName',
          details: { name: undefined }
        },
        undefined
      )
    })
  })

  describe('normalizeOptionalText', () => {
    it('normalizes optional text, preserving undefined and converting blank strings to null', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeOptionalText()).toBeUndefined()
      expect(CmsVerification.normalizeOptionalText(undefined)).toBeUndefined()
      expect(CmsVerification.normalizeOptionalText(null)).toBeNull()
      expect(CmsVerification.normalizeOptionalText('')).toBeNull()
      expect(CmsVerification.normalizeOptionalText('   ')).toBeNull()
      expect(CmsVerification.normalizeOptionalText('  hello world  ')).toBe('hello world')
      expect(CmsVerification.normalizeOptionalText(123)).toBeNull()
      expect(CmsVerification.normalizeOptionalText(0)).toBeNull()
      expect(CmsVerification.normalizeOptionalText(false)).toBeNull()
      expect(CmsVerification.normalizeOptionalText({})).toBeNull()
      expectTypeOf(CmsVerification.normalizeOptionalText('hello')).toEqualTypeOf<string | null | undefined>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('validates non-empty value when isRequired is true', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeOptionalText('  hello  ', true)).toBe('hello')
      expect(CmsVerification.normalizeOptionalText('   ', true, false)).toBeNull()
      expect(CmsVerification.normalizeOptionalText(undefined, true, false)).toBeNull()
      expect(reportSpy).not.toHaveBeenCalled()

      expect(() => CmsVerification.normalizeOptionalText('   ', true))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizeOptionalText(null, true))
        .toThrow(ErrorCenterError)
      expect(reportSpy).toHaveBeenCalledTimes(2)
    })
  })

  describe('normalizePhone', () => {
    it('preserves undefined, null, strips non-digits from strings, preserves leading zeros, and converts positive safe integers without reporting an error', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizePhone()).toBeUndefined()
      expect(CmsVerification.normalizePhone(undefined)).toBeUndefined()
      expect(CmsVerification.normalizePhone(null)).toBeNull()
      expect(CmsVerification.normalizePhone('84901234567')).toBe('84901234567')
      expect(CmsVerification.normalizePhone('+84 (90) 123-45-67')).toBe('84901234567')
      expect(CmsVerification.normalizePhone('0901234567')).toBe('0901234567')
      expect(CmsVerification.normalizePhone(' +7 999 123-45-67 ')).toBe('79991234567')
      expect(CmsVerification.normalizePhone('tel:+1-800-555-0199')).toBe('18005550199')
      expect(CmsVerification.normalizePhone(84901234567)).toBe('84901234567')
      expect(CmsVerification.normalizePhone(1, true)).toBe('1')
      expect(CmsVerification.normalizePhone(Number.MAX_SAFE_INTEGER, false)).toBe(String(Number.MAX_SAFE_INTEGER))
      expectTypeOf(CmsVerification.normalizePhone('+84 90 123 45 67')).toEqualTypeOf<string | null | undefined>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('returns null without reporting an error when invalid and isError is false', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizePhone(0, false)).toBeNull()
      expect(CmsVerification.normalizePhone(-0, false)).toBeNull()
      expect(CmsVerification.normalizePhone(-10, false)).toBeNull()
      expect(CmsVerification.normalizePhone(12.5, false)).toBeNull()
      expect(CmsVerification.normalizePhone(Number.NaN, false)).toBeNull()
      expect(CmsVerification.normalizePhone(Number.POSITIVE_INFINITY, false)).toBeNull()
      expect(CmsVerification.normalizePhone(Number.MAX_SAFE_INTEGER + 1, false)).toBeNull()
      expect(CmsVerification.normalizePhone('', false)).toBeNull()
      expect(CmsVerification.normalizePhone('   ', false)).toBeNull()
      expect(CmsVerification.normalizePhone('abc', false)).toBeNull()
      expect(CmsVerification.normalizePhone('---', false)).toBeNull()
      expect(CmsVerification.normalizePhone(false, false)).toBeNull()
      expect(CmsVerification.normalizePhone({}, false)).toBeNull()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('reports cms-verification:invalidPhone via ErrorCenterThrow.on and throws ErrorCenterError for invalid values', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(() => CmsVerification.normalizePhone(0))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizePhone(-10))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.normalizePhone('not-a-phone'))
        .toThrow(ErrorCenterError)

      expect(reportSpy).toHaveBeenNthCalledWith(
        1,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidPhone',
          details: { phone: 0 }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        2,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidPhone',
          details: { phone: -10 }
        },
        undefined
      )
      expect(reportSpy).toHaveBeenNthCalledWith(
        3,
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidPhone',
          details: { phone: 'not-a-phone' }
        },
        undefined
      )
    })
  })

  describe('normalizePage', () => {
    it('normalizes positive finite numbers by truncating decimals and clamping invalid inputs to 1', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizePage()).toBe(1)
      expect(CmsVerification.normalizePage(undefined)).toBe(1)
      expect(CmsVerification.normalizePage(1)).toBe(1)
      expect(CmsVerification.normalizePage(3)).toBe(3)
      expect(CmsVerification.normalizePage(4.9)).toBe(4)
      expect(CmsVerification.normalizePage(0)).toBe(1)
      expect(CmsVerification.normalizePage(-0)).toBe(1)
      expect(CmsVerification.normalizePage(-7)).toBe(1)
      expect(CmsVerification.normalizePage(Number.NaN)).toBe(1)
      expect(CmsVerification.normalizePage(Number.POSITIVE_INFINITY)).toBe(1)
      expect(CmsVerification.normalizePage(Number.NEGATIVE_INFINITY)).toBe(1)
      expect(CmsVerification.normalizePage('3')).toBe(1)
      expect(CmsVerification.normalizePage(null)).toBe(1)
      expect(CmsVerification.normalizePage({})).toBe(1)
      expectTypeOf(CmsVerification.normalizePage(2)).toEqualTypeOf<number>()
      expect(reportSpy).not.toHaveBeenCalled()
    })
  })

  describe('verify', () => {
    it('does not report an error and returns true when the callback or boolean value is true', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.verify(true, () => true, undefined, 'invalidId', { id: 1 })).toBe(true)
      expect(CmsVerification.verify(undefined, true, undefined, 'invalidId', { id: 1 })).toBe(true)
      expectTypeOf(CmsVerification.verify(false, true)).toEqualTypeOf<boolean>()
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('does not report an error and returns false when the callback or boolean value is false and isError is false', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.verify(false, () => false)).toBe(false)
      expect(CmsVerification.verify(false, false)).toBe(false)
      expect(CmsVerification.verify(
        false,
        false,
        undefined,
        'invalidCode',
        { code: 'bad code' }
      )).toBe(false)
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('uses the default invalid code when code is omitted and isError is true', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(() => CmsVerification.verify(true, () => false))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.verify(undefined, false))
        .toThrow(ErrorCenterError)
      expect(reportSpy).toHaveBeenCalledTimes(2)
      expect(reportSpy).toHaveBeenCalledWith(
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalid',
          details: undefined
        },
        undefined
      )
    })

    it('calls ErrorCenterThrow.on with assembled CMS verification cause and throws ErrorCenterError when false and code is provided', () => {
      ErrorCenter.setIsConsole(false)
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')
      const details = { code: 'bad code' }
      const rootCause = new Error('Validation failed')

      expect(() => CmsVerification.verify(undefined, () => false, { cause: rootCause }, 'invalidCode', details))
        .toThrow(ErrorCenterError)
      expect(() => CmsVerification.verify(true, false, { cause: rootCause }, 'invalidCode', details))
        .toThrow(ErrorCenterError)
      expect(reportSpy).toHaveBeenCalledTimes(2)
      expect(reportSpy).toHaveBeenCalledWith(
        {
          group: CMS_VERIFICATION_ERROR_GROUP,
          code: 'invalidCode',
          details
        },
        { cause: rootCause }
      )
    })

    it('throws ErrorCenterError with cause code when reporting through static ErrorCenterThrow', () => {
      ErrorCenter.setIsConsole(false)

      expect(() => CmsVerification.verify(true, () => false, undefined, 'invalidName', { name: '' }))
        .toThrow('invalidName')
    })
  })

  describe('normalizeGroup and normalizeKey', () => {
    it('trims valid group/key strings including Unicode and returns undefined for empty or non-string inputs without reporting an error', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeGroup('  auth:rate-limit  ')).toBe('auth:rate-limit')
      expect(CmsVerification.normalizeGroup('  группа:тест  ')).toBe('группа:тест')
      expect(CmsVerification.normalizeGroup('   ')).toBeUndefined()
      expect(CmsVerification.normalizeGroup('')).toBeUndefined()
      expect(CmsVerification.normalizeGroup('\t\n\r ')).toBeUndefined()
      expect(CmsVerification.normalizeGroup(false)).toBeUndefined()
      expect(CmsVerification.normalizeGroup(0)).toBeUndefined()
      expect(CmsVerification.normalizeGroup(null)).toBeUndefined()
      expect(CmsVerification.normalizeGroup(undefined)).toBeUndefined()
      expect(CmsVerification.normalizeGroup(123)).toBeUndefined()
      expect(CmsVerification.normalizeGroup({})).toBeUndefined()
      expectTypeOf(CmsVerification.normalizeGroup('auth')).toEqualTypeOf<string | undefined>()

      expect(CmsVerification.normalizeKey('  login:admin  ')).toBe('login:admin')
      expect(CmsVerification.normalizeKey('  khóa_tiếng_Việt  ')).toBe('khóa_tiếng_Việt')
      expect(CmsVerification.normalizeKey('   ')).toBeUndefined()
      expect(CmsVerification.normalizeKey('')).toBeUndefined()
      expect(CmsVerification.normalizeKey('\t\n\r ')).toBeUndefined()
      expect(CmsVerification.normalizeKey(false)).toBeUndefined()
      expect(CmsVerification.normalizeKey(0)).toBeUndefined()
      expect(CmsVerification.normalizeKey(null)).toBeUndefined()
      expect(CmsVerification.normalizeKey(undefined)).toBeUndefined()
      expect(CmsVerification.normalizeKey(123)).toBeUndefined()
      expect(CmsVerification.normalizeKey({})).toBeUndefined()
      expectTypeOf(CmsVerification.normalizeKey('key')).toEqualTypeOf<string | undefined>()
      expect(reportSpy).not.toHaveBeenCalled()
    })
  })

  describe('normalizeTtlMs', () => {
    it('normalizes positive finite durations to integers >= 1 and returns undefined for zero, negative, non-finite, or non-number values without reporting an error', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(CmsVerification.normalizeTtlMs(5000)).toBe(5000)
      expect(CmsVerification.normalizeTtlMs(123.9)).toBe(123)
      expect(CmsVerification.normalizeTtlMs(0.5)).toBe(1)
      expect(CmsVerification.normalizeTtlMs(Number.MIN_VALUE)).toBe(1)
      expect(CmsVerification.normalizeTtlMs(0)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(-0)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(-100)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(Number.NaN)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(Number.POSITIVE_INFINITY)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(Number.NEGATIVE_INFINITY)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs('5000')).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(null)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(false)).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs({})).toBeUndefined()
      expect(CmsVerification.normalizeTtlMs(undefined)).toBeUndefined()
      expectTypeOf(CmsVerification.normalizeTtlMs(1000)).toEqualTypeOf<number | undefined>()
      expect(reportSpy).not.toHaveBeenCalled()
    })
  })
})
