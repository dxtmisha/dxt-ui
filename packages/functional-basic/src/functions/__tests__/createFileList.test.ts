/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createFileList } from '../createFileList'

/**
 * Helper to create a mock FileList instance in jsdom /
 * Вспомогательная функция для создания mock FileList в jsdom
 */
function buildMockFileList(items: readonly File[]): FileList {
  const fileList = Object.create(FileList.prototype) as Record<number | string, unknown>

  items.forEach((file, index) => {
    fileList[index] = file
  })

  Object.defineProperty(fileList, 'length', {
    value: items.length,
    enumerable: false
  })

  Object.defineProperty(fileList, 'item', {
    value: (index: number): File | null => items[index] ?? null,
    enumerable: false
  })

  return fileList as unknown as FileList
}

describe('createFileList', () => {
  let originalWindow: typeof window
  let originalDataTransfer: typeof DataTransfer
  let originalFile: typeof File

  beforeEach(() => {
    originalWindow = globalThis.window
    originalDataTransfer = globalThis.DataTransfer
    originalFile = globalThis.File

    class MockDataTransfer {
      private readonly list: File[] = []
      readonly items = {
        add: (file: File) => {
          this.list.push(file)
        }
      }

      get files(): FileList {
        return buildMockFileList(this.list)
      }
    }

    globalThis.DataTransfer = MockDataTransfer as unknown as typeof DataTransfer
  })

  afterEach(() => {
    globalThis.window = originalWindow
    globalThis.DataTransfer = originalDataTransfer
    globalThis.File = originalFile
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (File, File[], readonly tuples, and multiple flag)', () => {
    it('should create a FileList from a single File with Unicode filename and preserve return type', () => {
      const file = new File(['hello'], 'документ-Nguyễn-🚀.txt', { type: 'text/plain' })
      const result = createFileList(file)

      expect(result).toBeInstanceOf(FileList)
      expect(result?.length).toBe(1)
      expect(result?.item(0)).toBe(file)
      expectTypeOf(result).toEqualTypeOf<FileList | undefined>()
    })

    it('should create a FileList from File[] and readonly File[] without mutating caller input', () => {
      const fileA = new File(['a'], 'a.txt', { type: 'text/plain' })
      const fileB = new File(['b'], 'b.txt', { type: 'text/plain' })
      const source = [fileA, fileB] as const
      const mutableSource = [fileA, fileB]

      const readonlyResult = createFileList(source)
      expect(readonlyResult?.length).toBe(2)
      expect(readonlyResult?.item(0)).toBe(fileA)
      expect(readonlyResult?.item(1)).toBe(fileB)

      const singleResult = createFileList(mutableSource, false)
      expect(singleResult?.length).toBe(1)
      expect(singleResult?.item(0)).toBe(fileA)
      expect(mutableSource).toEqual([fileA, fileB])
    })
  })

  describe('Existing FileList pass-through and single-file slicing', () => {
    it('should return an existing FileList directly when multiple is true or length is at most 1', () => {
      const fileA = new File(['a'], 'a.txt', { type: 'text/plain' })
      const fileB = new File(['b'], 'b.txt', { type: 'text/plain' })
      const emptyList = buildMockFileList([])
      const singleList = buildMockFileList([fileA])
      const multiList = buildMockFileList([fileA, fileB])

      globalThis.DataTransfer = undefined as unknown as typeof DataTransfer

      expect(createFileList(emptyList, false)).toBe(emptyList)
      expect(createFileList(singleList, false)).toBe(singleList)
      expect(createFileList(multiList, true)).toBe(multiList)
      expect(createFileList(multiList, false)).toBeUndefined()
    })

    it('should slice a multi-file FileList to the first file when multiple is false', () => {
      const fileA = new File(['a'], 'a.txt', { type: 'text/plain' })
      const fileB = new File(['b'], 'b.txt', { type: 'text/plain' })
      const multiList = buildMockFileList([fileA, fileB])

      const sliced = createFileList(multiList, false)

      expect(sliced).not.toBe(multiList)
      expect(sliced?.length).toBe(1)
      expect(sliced?.item(0)).toBe(fileA)
    })
  })

  describe('Empty, nullish, invalid runtime inputs, missing APIs, and SSR safety', () => {
    it('should return undefined for null, undefined, empty arrays, and arrays without valid File items', () => {
      const firstFile = new File(['first'], 'first.txt', { type: 'text/plain' })
      const secondFile = new File(['second'], 'second.txt', { type: 'text/plain' })

      expect(createFileList()).toBeUndefined()
      expect(createFileList(null)).toBeUndefined()
      expect(createFileList([])).toBeUndefined()

      // Mixed runtime array keeps only File instances
      const mixedResult = createFileList(['invalid', firstFile, null, secondFile] as unknown as File[])
      expect(mixedResult?.length).toBe(2)
      expect(mixedResult?.item(0)).toBe(firstFile)
      expect(mixedResult?.item(1)).toBe(secondFile)

      // Mixed runtime array with multiple=false keeps only the first valid File
      const mixedSingle = createFileList(['invalid', firstFile, secondFile] as unknown as File[], false)
      expect(mixedSingle?.length).toBe(1)
      expect(mixedSingle?.item(0)).toBe(firstFile)

      // Array with no valid File instances returns undefined without instantiating DataTransfer
      const dataTransferSpy = vi.fn()
      globalThis.DataTransfer = class SpyDataTransfer {
        constructor() {
          dataTransferSpy()
        }
      } as unknown as typeof DataTransfer

      expect(createFileList(['a.txt', 123] as unknown as File[])).toBeUndefined()
      expect(createFileList([])).toBeUndefined()
      expect(dataTransferSpy).not.toHaveBeenCalled()
    })

    it('should return undefined gracefully when DataTransfer or File API is unavailable', () => {
      const file = new File(['a'], 'a.txt', { type: 'text/plain' })

      globalThis.DataTransfer = undefined as unknown as typeof DataTransfer
      expect(createFileList(file)).toBeUndefined()
      expect(createFileList([file])).toBeUndefined()

      globalThis.DataTransfer = originalDataTransfer
      globalThis.File = undefined as unknown as typeof File
      expect(createFileList(file)).toBeUndefined()
    })

    it('should return undefined safely in non-DOM (SSR) environments', () => {
      const file = new File(['ssr'], 'ssr.txt', { type: 'text/plain' })
      // @ts-expect-error simulating SSR without window
      globalThis.window = undefined

      expect(createFileList(file)).toBeUndefined()
      expect(createFileList([file])).toBeUndefined()
    })
  })
})
