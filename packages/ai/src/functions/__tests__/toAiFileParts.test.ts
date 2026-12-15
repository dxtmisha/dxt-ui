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

    it('omits filename property completely when filename is absent or empty string', () => {
      const result = toAiFileParts([
        { mime: 'text/plain', base64: 'YWJj' },
        { mime: 'text/plain', filename: '', base64: 'ZGVm' },
        { mime: 'image/png', filename: '', url: 'https://example.com/a.png' }
      ])

      expect(result).toEqual([
        { type: 'file', mediaType: 'text/plain', data: 'YWJj' },
        { type: 'file', mediaType: 'text/plain', data: 'ZGVm' },
        { type: 'file', mediaType: 'image/png', data: new URL('https://example.com/a.png') }
      ])
      for (const part of result) {
        expect('filename' in part).toBe(false)
      }
    })

    it('unwraps base64 data: URLs (including RFC 2397 params, case-insensitivity, whitespace, multiline RFC 2045, and empty MIME fallback)', () => {
      const result = toAiFileParts([
        {
          mime: 'image/png',
          filename: 'photo.webp',
          base64: 'data:image/webp;base64,YWJj\r\nZGVm'
        },
        {
          mime: 'application/octet-stream',
          base64: 'data:text/plain;charset=utf-8;base64,SGVsbG8='
        },
        {
          mime: 'application/octet-stream',
          base64: 'data:text/csv;charset=UTF-8;name=report.csv;base64,YSxi'
        },
        {
          mime: 'text/plain',
          base64: 'data:;charset=utf-8;base64,SGVsbG8='
        },
        {
          mime: 'text/plain',
          base64: 'data:;base64,SGVsbG8='
        },
        {
          mime: 'image/png',
          base64: '  DATA: Image/JPEG ;BASE64, YWJj  '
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
        },
        {
          type: 'file',
          mediaType: 'text/csv',
          data: 'YSxi'
        },
        {
          type: 'file',
          mediaType: 'text/plain',
          data: 'SGVsbG8='
        },
        {
          type: 'file',
          mediaType: 'text/plain',
          data: 'SGVsbG8='
        },
        {
          type: 'file',
          mediaType: 'Image/JPEG',
          data: 'YWJj'
        }
      ])
    })

    it('falls back from malformed url to base64 data: URL unwrapping', () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})

      const result = toAiFileParts([
        {
          mime: 'application/octet-stream',
          url: 'not a url',
          base64: 'data:application/pdf;charset=utf-8;base64,JVBERi0xLjQ='
        }
      ])

      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(result).toEqual([
        {
          type: 'file',
          mediaType: 'application/pdf',
          data: 'JVBERi0xLjQ='
        }
      ])
    })

    it('passes through non-matching or empty-payload data URLs as raw base64 strings with item mime', () => {
      const result = toAiFileParts([
        { mime: 'image/png', base64: 'data:image/png;base64,' },
        { mime: 'image/png', base64: 'data:image/png;base64,   ' },
        { mime: 'text/plain', base64: 'data:text/plain,Hello%20World' }
      ])

      expect(result).toEqual([
        { type: 'file', mediaType: 'image/png', data: 'data:image/png;base64,' },
        { type: 'file', mediaType: 'image/png', data: 'data:image/png;base64,   ' },
        { type: 'file', mediaType: 'text/plain', data: 'data:text/plain,Hello%20World' }
      ])
    })
  })

  describe('Immutability, determinism, and Unicode handling', () => {
    it('does not mutate caller input array or item objects and preserves Unicode filenames and RFC 2397 params', () => {
      const item: AiFileItem = {
        mime: 'application/pdf',
        filename: 'Отчёт_Nguyễn_🚀.pdf',
        base64: 'data123'
      }
      const unicodeDataUrlItem: AiFileItem = {
        mime: 'application/octet-stream',
        filename: '日本語_café.txt',
        base64: 'data:text/plain;charset=utf-8;name=Отчёт_Nguyễn_🚀.txt;base64,SGVsbG8='
      }
      const items = [item, unicodeDataUrlItem]

      const first = toAiFileParts(items)
      const second = toAiFileParts(items)

      expect(items).toHaveLength(2)
      expect(item).toEqual({
        mime: 'application/pdf',
        filename: 'Отчёт_Nguyễn_🚀.pdf',
        base64: 'data123'
      })
      expect(first).toEqual([
        {
          type: 'file',
          mediaType: 'application/pdf',
          filename: 'Отчёт_Nguyễn_🚀.pdf',
          data: 'data123'
        },
        {
          type: 'file',
          mediaType: 'text/plain',
          filename: '日本語_café.txt',
          data: 'SGVsbG8='
        }
      ])
      expect(second).toEqual(first)
      expect(second).not.toBe(first)
      expect(second[0]).not.toBe(first[0])
    })
  })
})
