/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import { isFileList } from '../isFileList'

describe('isFileList', () => {
  let originalFileList: typeof FileList

  beforeEach(() => {
    originalFileList = globalThis.FileList
  })

  afterEach(() => {
    globalThis.FileList = originalFileList
  })

  describe('Standard functional requirements (FileList instances & TypeScript narrowing)', () => {
    it('should return true for native input.files FileList and narrow type to FileList', () => {
      const input = document.createElement('input')
      input.type = 'file'
      const value: unknown = input.files

      expect(isFileList(value)).toBe(true)

      if (isFileList(value)) {
        expectTypeOf(value).toEqualTypeOf<FileList>()
        expect(value.length).toBe(0)
      }
    })
  })

  describe('Non-FileList values, File arrays, falsy traps, and missing global FileList API', () => {
    it('should return false for File, File[], primitives, array-like objects, and spoofed Symbol.toStringTag', () => {
      const file = new File(['hello'], 'a.txt', { type: 'text/plain' })
      const spoofed = { [Symbol.toStringTag]: 'FileList', length: 0 }

      expect(isFileList(file)).toBe(false)
      expect(isFileList([file])).toBe(false)
      expect(isFileList(spoofed)).toBe(false)
      expect(isFileList()).toBe(false)
      expect(isFileList(undefined)).toBe(false)
      expect(isFileList(null)).toBe(false)
      expect(isFileList('')).toBe(false)
      expect(isFileList(0)).toBe(false)
      expect(isFileList(false)).toBe(false)
      expect(isFileList([])).toBe(false)
      expect(isFileList({})).toBe(false)
    })

    it('should return false safely when global FileList constructor is unavailable or non-callable', () => {
      const input = document.createElement('input')
      input.type = 'file'
      const nativeFiles = input.files

      globalThis.FileList = undefined as unknown as typeof FileList

      expect(isFileList(nativeFiles)).toBe(false)
      expect(isFileList(null)).toBe(false)

      globalThis.FileList = {} as unknown as typeof FileList
      expect(isFileList(nativeFiles)).toBe(false)
    })
  })
})
