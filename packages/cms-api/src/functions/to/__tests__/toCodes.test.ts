import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterThrow } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../registerCmsErrorCauses'
import { toCodes } from '../toCodes'

describe('toCodes', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Normalization, deduplication & immutability)', () => {
    it('trims valid codes, deduplicates preserved order, preserves return type, and does not mutate frozen caller arrays', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')
      const input = Object.freeze(['  admin  ', 'users:read', 'admin', '  users:read  ', 'roles:write'])

      const result = toCodes(input)
      expectTypeOf(result).toEqualTypeOf<string[]>()
      expect(result).toEqual(['admin', 'users:read', 'roles:write'])
      expect(input).toEqual(['  admin  ', 'users:read', 'admin', '  users:read  ', 'roles:write'])
      expect(reportSpy).not.toHaveBeenCalled()
    })
  })

  describe('Boundary values, nullish, sparse arrays & whitespace filtering', () => {
    it('returns empty array for missing, empty, or non-array runtime inputs without reporting errors', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')

      expect(toCodes()).toEqual([])
      expect(toCodes(undefined)).toEqual([])
      expect(toCodes([])).toEqual([])
      expect(toCodes(null as unknown as readonly unknown[])).toEqual([])
      expect(toCodes('admin' as unknown as readonly unknown[])).toEqual([])
      expect(reportSpy).not.toHaveBeenCalled()
    })

    it('filters out blank, whitespace-containing, falsy non-string, and sparse array holes safely', () => {
      const reportSpy = vi.spyOn(ErrorCenterThrow, 'on')
      const sparseInput: unknown[] = ['  alpha  ']
      sparseInput[2] = 'beta'
      const mixed = [
        ...sparseInput,
        'bad code',
        'bad\tcode',
        'bad\ncode',
        '   ',
        '\t\r\n',
        '',
        0,
        false,
        null,
        undefined,
        {}
      ]

      expect(toCodes(mixed)).toEqual(['alpha', 'beta'])
      expect(reportSpy).not.toHaveBeenCalled()
    })
  })

  describe('Multilingual and Unicode handling', () => {
    it('preserves Cyrillic, Vietnamese diacritics, and Emoji inside valid normalized codes', () => {
      const input = ['  роль:админ  ', '  quản_trị  ', 'тег🚀', '  роль:админ']

      expect(toCodes(input)).toEqual(['роль:админ', 'quản_trị', 'тег🚀'])
    })
  })
})
