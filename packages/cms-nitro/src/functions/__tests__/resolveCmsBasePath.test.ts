import { describe, expect, expectTypeOf, it } from 'vitest'

import { resolveCmsBasePath } from '../resolveCmsBasePath'

describe('resolveCmsBasePath', () => {
  describe('Standard functional requirements', () => {
    it('returns /api/cms for undefined, null, empty, and whitespace-only inputs', () => {
      expect(resolveCmsBasePath()).toBe('/api/cms')
      expect(resolveCmsBasePath(undefined)).toBe('/api/cms')
      expect(resolveCmsBasePath(null)).toBe('/api/cms')
      expect(resolveCmsBasePath('')).toBe('/api/cms')
      expect(resolveCmsBasePath('   \t\n\r  ')).toBe('/api/cms')
    })

    it('preserves exact signature and string return type', () => {
      expectTypeOf(resolveCmsBasePath).toEqualTypeOf<(basePath?: string | null) => string>()
      expectTypeOf(resolveCmsBasePath('/api/cms')).toEqualTypeOf<string>()
    })
  })

  describe('Slash normalization and edge cases', () => {
    it.each([
      { input: '/api/cms', expected: '/api/cms' },
      { input: '/api/cms/', expected: '/api/cms' },
      { input: '///api/cms///', expected: '/api/cms' },
      { input: '///api//cms///', expected: '/api/cms' },
      { input: '//evil.example/cms/', expected: '/evil.example/cms' },
      { input: '  custom/cms///  ', expected: '/custom/cms' },
      { input: 'v1', expected: '/v1' },
      { input: '/', expected: '' },
      { input: '///', expected: '' },
      { input: '  /  ', expected: '' }
    ])('normalizes $input -> "$expected"', ({ input, expected }) => {
      expect(resolveCmsBasePath(input)).toBe(expected)
    })

    it('preserves unicode segments and remains deterministic across calls', () => {
      const unicodePath = ' /раздел/tiếng-việt/ '

      expect(resolveCmsBasePath(unicodePath)).toBe('/раздел/tiếng-việt')
      expect(resolveCmsBasePath(unicodePath)).toBe('/раздел/tiếng-việt')
    })

    it('handles long sequences of leading and trailing slashes in linear time', () => {
      const manySlashes = '/'.repeat(10000)

      expect(resolveCmsBasePath(manySlashes)).toBe('')
      expect(resolveCmsBasePath(`${manySlashes}api/cms${manySlashes}`)).toBe('/api/cms')
    })
  })
})
