import { ErrorCenter } from '@dxtmisha/functional-basic'
import type { FilePart } from 'ai'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { toAiFileParts } from '../toAiFileParts'
import type { AiFileItem } from '../../types/aiTypes'

describe('toAiFileParts', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path and types)', () => {
    it('returns an empty array for an empty input list', () => {
      expect(toAiFileParts([])).toEqual([])
    })

    it('converts URL and base64 items into FilePart[] preserving optional filename', () => {
      const items: AiFileItem[] = [
        { mime: 'application/pdf', filename: 'spec.pdf', base64: 'pdfBase64' },
        { mime: 'text/plain', url: 'https://example.com/notes.txt' },
        { mime: 'image/png', filename: 'chart.png', url: 'https://example.com/chart.png' }
      ]

      expect(toAiFileParts(items)).toEqual([
        { type: 'file', mediaType: 'application/pdf', filename: 'spec.pdf', data: 'pdfBase64' },
        { type: 'file', mediaType: 'text/plain', data: new URL('https://example.com/notes.txt') },
        { type: 'file', mediaType: 'image/png', filename: 'chart.png', data: new URL('https://example.com/chart.png') }
      ])
    })

    it('prefers url over base64 when both are provided and valid', () => {
      const result = toAiFileParts([
        { mime: 'image/webp', url: 'https://example.com/image.webp', base64: 'fallbackBase64' }
      ])

      expect(result).toEqual([
        { type: 'file', mediaType: 'image/webp', data: new URL('https://example.com/image.webp') }
      ])
    })

    it('accepts readonly tuples and returns FilePart[]', () => {
      const readonlyItems = [
        { mime: 'text/plain', base64: 'YWJj' }
      ] as const

      const result = toAiFileParts(readonlyItems)
      expectTypeOf(result).toEqualTypeOf<FilePart[]>()
      expect(result).toEqual([{ type: 'file', mediaType: 'text/plain', data: 'YWJj' }])
    })
  })

  describe('Boundary values and invalid inputs', () => {
    it('skips items missing both url and base64 and preserves empty-string base64', () => {
      const result = toAiFileParts([
        { mime: 'application/octet-stream' },
        { mime: 'text/plain', base64: '' }
      ])

      expect(result).toEqual([
        { type: 'file', mediaType: 'text/plain', data: '' }
      ])
    })

    it('trims surrounding whitespace around valid URLs', () => {
      const result = toAiFileParts([
        { mime: 'text/plain', url: '  https://example.com/trimmed.txt  ' }
      ])

      expect(result).toEqual([
        { type: 'file', mediaType: 'text/plain', data: new URL('https://example.com/trimmed.txt') }
      ])
    })

    it('reports malformed URLs to ErrorCenter and falls back to base64 or skips safely', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})

      const result = toAiFileParts([
        { mime: 'text/plain', url: 'not-a-valid-url' },
        { mime: 'application/pdf', url: '://bad', base64: 'fallbackPdf' },
        { mime: 'text/plain', url: '   ', base64: 'whitespaceUrlFallback' }
      ])

      expect(errorSpy).toHaveBeenCalledTimes(2)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'ai-files',
        code: 'invalidUrl'
      }))
      expect(result).toEqual([
        { type: 'file', mediaType: 'application/pdf', data: 'fallbackPdf' },
        { type: 'file', mediaType: 'text/plain', data: 'whitespaceUrlFallback' }
      ])
    })

    it('unwraps base64 data: URLs (including multiline RFC 2045 payloads and empty MIME fallback)', () => {
      const result = toAiFileParts([
        {
          mime: 'image/png',
          filename: 'photo.webp',
          base64: 'data:image/webp;base64,YWJj\r\nZGVm'
        },
        {
          mime: 'text/plain',
          base64: 'data:;base64,SGVsbG8='
        }
      ])

      expect(result).toEqual([
        {
          type: 'file',
          mediaType: 'image/webp',
          filename: 'photo.webp',
          data: 'YWJj\r\nZGVm'
        },
        {
          type: 'file',
          mediaType: 'text/plain',
          data: 'SGVsbG8='
        }
      ])
    })
  })

  describe('Immutability and Unicode filenames', () => {
    it('does not mutate caller input array or item objects and preserves Unicode filenames', () => {
      const item: AiFileItem = {
        mime: 'application/pdf',
        filename: 'Отчёт_Nguyễn_🚀.pdf',
        base64: 'data123'
      }
      const items = [item]

      const result = toAiFileParts(items)

      expect(items).toHaveLength(1)
      expect(item).toEqual({
        mime: 'application/pdf',
        filename: 'Отчёт_Nguyễn_🚀.pdf',
        base64: 'data123'
      })
      expect(result).toEqual([
        {
          type: 'file',
          mediaType: 'application/pdf',
          filename: 'Отчёт_Nguyễn_🚀.pdf',
          data: 'data123'
        }
      ])
    })
  })
})
