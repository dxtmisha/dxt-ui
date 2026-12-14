import type { FilePart } from 'ai'
import { describe, expect, expectTypeOf, it } from 'vitest'
import { AiFiles } from '../AiFiles'
import type { AiFileItem, AiImageItem } from '../../../types/aiTypes'

describe('AiFiles', () => {
  describe('Standard functional requirements (Happy path, generics, and chaining)', () => {
    it('initializes empty and returns empty arrays from get() and toParts()', () => {
      const files = new AiFiles()

      expect(files.get()).toEqual([])
      expect(files.toParts()).toEqual([])
    })

    it('adds files with fluent chaining, converts to FilePart[], and resets state', () => {
      const files = new AiFiles()

      expect(files.add({ mime: 'application/pdf', filename: 'spec.pdf', base64: 'pdfBase64' })).toBe(files)
      expect(files.add({ mime: 'text/plain', url: 'https://example.com/notes.txt' })).toBe(files)

      expect(files.get()).toEqual([
        { mime: 'application/pdf', filename: 'spec.pdf', base64: 'pdfBase64' },
        { mime: 'text/plain', url: 'https://example.com/notes.txt' }
      ])

      expect(files.toParts()).toEqual([
        { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'pdfBase64' },
        { type: 'file', mediaType: 'text/plain', data: new URL('https://example.com/notes.txt') }
      ])

      expect(files.reset()).toBe(files)
      expect(files.get()).toEqual([])
      expect(files.toParts()).toEqual([])
    })

    it('preserves generic item type parameter for specialized subclasses/instances', () => {
      const defaultFiles = new AiFiles()
      const imageFiles = new AiFiles<AiImageItem>()

      expectTypeOf(defaultFiles.get()).toEqualTypeOf<AiFileItem[]>()
      expectTypeOf(defaultFiles.toParts()).toEqualTypeOf<FilePart[]>()
      expectTypeOf(imageFiles.get()).toEqualTypeOf<AiImageItem[]>()
    })
  })

  describe('Immutability and instance isolation', () => {
    it('isolates internal items from mutations of input objects and returned arrays/items', () => {
      const files = new AiFiles()
      const inputFile: AiFileItem = {
        mime: 'application/pdf',
        filename: 'report.pdf',
        base64: 'original'
      }

      files.add(inputFile)
      inputFile.filename = 'mutated-input.pdf'
      inputFile.base64 = 'corrupted'

      expect(files.get()).toEqual([
        { mime: 'application/pdf', filename: 'report.pdf', base64: 'original' }
      ])

      const snapshot = files.get()
      snapshot[0]!.filename = 'mutated-output.pdf'
      snapshot.push({ mime: 'text/csv', base64: 'extra' })

      expect(files.get()).toEqual([
        { mime: 'application/pdf', filename: 'report.pdf', base64: 'original' }
      ])
    })

    it('keeps separate AiFiles instances completely isolated', () => {
      const first = new AiFiles()
      const second = new AiFiles()

      first.add({ mime: 'text/plain', base64: 'first' })
      second.add({ mime: 'text/plain', base64: 'second' })

      first.reset()
      expect(first.get()).toEqual([])
      expect(second.get()).toEqual([{ mime: 'text/plain', base64: 'second' }])
    })
  })
})
