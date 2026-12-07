/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import { isFile } from '../isFile'

describe('isFile', () => {
  let originalFile: typeof File

  beforeEach(() => {
    originalFile = globalThis.File
  })

  afterEach(() => {
    globalThis.File = originalFile
  })

  describe('Standard functional requirements (File instances & TypeScript narrowing)', () => {
    it('should return true for File instances (including Unicode names) and narrow type to File', () => {
      const value: unknown = new File(['hello'], 'документ-Nguyễn-🚀.txt', { type: 'text/plain' })

      expect(isFile(value)).toBe(true)

      if (isFile(value)) {
        expectTypeOf(value).toEqualTypeOf<File>()
        expect(value.name).toBe('документ-Nguyễn-🚀.txt')
      }
    })

    it('should work as an Array.prototype.filter predicate', () => {
      const file = new File(['data'], 'report.pdf', { type: 'application/pdf' })
      const items: unknown[] = ['path.txt', null, file, undefined, 42]
      const filtered = items.filter(isFile)

      expect(filtered).toEqual([file])
      expectTypeOf(filtered).toEqualTypeOf<File[]>()
    })
  })

  describe('Non-File values, Blob, falsy traps, and missing global File API', () => {
    it('should return false for Blob, primitives, plain objects, and spoofed Symbol.toStringTag', () => {
      const blob = new Blob(['raw'], { type: 'text/plain' })
      const spoofed = { [Symbol.toStringTag]: 'File', name: 'fake.txt' }

      expect(isFile(blob)).toBe(false)
      expect(isFile(spoofed)).toBe(false)
      expect(isFile()).toBe(false)
      expect(isFile(undefined)).toBe(false)
      expect(isFile(null)).toBe(false)
      expect(isFile('')).toBe(false)
      expect(isFile('file.txt')).toBe(false)
      expect(isFile(0)).toBe(false)
      expect(isFile(false)).toBe(false)
      expect(isFile([])).toBe(false)
      expect(isFile({})).toBe(false)
    })

    it('should return false safely when global File constructor is unavailable or non-callable', () => {
      const file = new File(['ssr'], 'ssr.txt', { type: 'text/plain' })
      globalThis.File = undefined as unknown as typeof File

      expect(isFile(file)).toBe(false)
      expect(isFile(null)).toBe(false)

      globalThis.File = {} as unknown as typeof File
      expect(isFile(file)).toBe(false)
    })
  })
})
