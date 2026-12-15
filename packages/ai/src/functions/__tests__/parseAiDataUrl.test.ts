import { describe, expect, expectTypeOf, it } from 'vitest'
import { parseAiDataUrl, type AiParsedDataUrl } from '../parseAiDataUrl'

describe('parseAiDataUrl', () => {
  describe('Standard functional requirements (Happy path and types)', () => {
    it.each([
      {
        label: 'PNG image',
        input: 'data:image/png;base64,iVBORw0KGgo=',
        expected: { mime: 'image/png', base64: 'iVBORw0KGgo=' }
      },
      {
        label: 'PDF document',
        input: 'data:application/pdf;base64,JVBERi0xLjQ=',
        expected: { mime: 'application/pdf', base64: 'JVBERi0xLjQ=' }
      },
      {
        label: 'SVG with plus sign in subtype',
        input: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=',
        expected: { mime: 'image/svg+xml', base64: 'PHN2Zz48L3N2Zz4=' }
      },
      {
        label: 'Vendor MIME subtype with dots and hyphens',
        input: 'data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,UEsDBAo=',
        expected: {
          mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          base64: 'UEsDBAo='
        }
      }
    ])('parses standard base64 data URLs ($label)', ({ input, expected }) => {
      expect(parseAiDataUrl(input)).toEqual(expected)
    })

    it('handles case-insensitive scheme and base64 token', () => {
      expect(parseAiDataUrl('DATA:Image/PNG;BASE64,YWJj')).toEqual({
        mime: 'Image/PNG',
        base64: 'YWJj'
      })
      expect(parseAiDataUrl('Data:text/plain;Base64,SGVsbG8=')).toEqual({
        mime: 'text/plain',
        base64: 'SGVsbG8='
      })
    })

    it('supports RFC 2397 media-type parameters before ;base64,', () => {
      expect(parseAiDataUrl('data:text/plain;charset=utf-8;base64,SGVsbG8=')).toEqual({
        mime: 'text/plain',
        base64: 'SGVsbG8='
      })
      expect(parseAiDataUrl('data:text/csv;charset=UTF-8;name=report.csv;base64,YSxi')).toEqual({
        mime: 'text/csv',
        base64: 'YSxi'
      })
      expect(parseAiDataUrl('data:;charset=utf-8;base64,SGVsbG8=')).toEqual({
        base64: 'SGVsbG8='
      })
    })

    it('preserves multiline RFC 2045 base64 payloads', () => {
      expect(parseAiDataUrl('data:image/webp;base64,YWJj\r\nZGVm\nZ2hp')).toEqual({
        mime: 'image/webp',
        base64: 'YWJj\r\nZGVm\nZ2hp'
      })
    })

    it('exposes exact AiParsedDataUrl | undefined return type', () => {
      const parsed = parseAiDataUrl('data:image/png;base64,YWJj')

      expectTypeOf(parsed).toEqualTypeOf<AiParsedDataUrl | undefined>()
      expect(parsed).toEqual({ mime: 'image/png', base64: 'YWJj' })
    })
  })

  describe('Boundary values, whitespace handling, and empty MIME', () => {
    it('omits mime key completely when MIME type is empty or whitespace-only', () => {
      const emptyMime = parseAiDataUrl('data:;base64,SGVsbG8=')
      const whitespaceMime = parseAiDataUrl('data:   ;base64,SGVsbG8=')

      expect(emptyMime).toEqual({ base64: 'SGVsbG8=' })
      expect(whitespaceMime).toEqual({ base64: 'SGVsbG8=' })
      expect(emptyMime && 'mime' in emptyMime).toBe(false)
      expect(whitespaceMime && 'mime' in whitespaceMime).toBe(false)
    })

    it('trims surrounding whitespace around the data URL, MIME type, and payload boundaries', () => {
      expect(parseAiDataUrl('  data: image/jpeg ;base64,  YWJj  \n')).toEqual({
        mime: 'image/jpeg',
        base64: 'YWJj'
      })
      expect(parseAiDataUrl('\tdata:text/plain;base64,\nYWJj\r\nZGVm\r\n')).toEqual({
        mime: 'text/plain',
        base64: 'YWJj\r\nZGVm'
      })
    })

    it.each([
      ['empty string', ''],
      ['whitespace-only string', '   \t\r\n  '],
      ['empty payload after comma', 'data:image/png;base64,'],
      ['whitespace-only payload after comma', 'data:image/png;base64,   \r\n\t'],
      ['empty MIME and empty payload', 'data:;base64,']
    ])('returns undefined for %s', (_label, input) => {
      expect(parseAiDataUrl(input)).toBeUndefined()
    })

    it('parses minimal single-character payload and preserves commas or ;base64, inside payload', () => {
      expect(parseAiDataUrl('data:text/plain;base64,A')).toEqual({
        mime: 'text/plain',
        base64: 'A'
      })
      expect(parseAiDataUrl('data:image/png;base64,YWJj;base64,ZGVm')).toEqual({
        mime: 'image/png',
        base64: 'YWJj;base64,ZGVm'
      })
    })
  })

  describe('Non-matching inputs and malformed data URLs', () => {
    it.each([
      ['raw base64 without prefix', 'iVBORw0KGgo='],
      ['HTTP URL', 'https://example.com/image.png'],
      ['blob URL', 'blob:https://example.com/550e8400-e29b-41d4-a716-446655440000'],
      ['non-base64 data URL', 'data:text/plain,Hello%20World'],
      ['non-base64 data URL with charset', 'data:text/plain;charset=utf-8,Hello'],
      ['base64 token not immediately before comma', 'data:text/plain;base64;charset=utf-8,SGVsbG8='],
      ['missing comma separator', 'data:image/png;base64'],
      ['missing base64 flag', 'data:image/png,YWJj'],
      ['embedded data URL not at string start', 'prefix data:image/png;base64,YWJj'],
      ['javascript URI', 'javascript:alert(1)']
    ])('returns undefined for %s', (_label, input) => {
      expect(parseAiDataUrl(input)).toBeUndefined()
    })
  })

  describe('Determinism, security boundaries, ReDoS resilience, and Unicode', () => {
    it('is strictly deterministic across repeated calls and returns distinct object instances', () => {
      const input = 'data:image/png;base64,YWJj'
      const first = parseAiDataUrl(input)
      const second = parseAiDataUrl(input)

      expect(first).toEqual({ mime: 'image/png', base64: 'YWJj' })
      expect(second).toEqual({ mime: 'image/png', base64: 'YWJj' })
      expect(first).not.toBe(second)
    })

    it('extracts HTML and SVG data URLs as inert strings without prototype pollution', () => {
      const htmlResult = parseAiDataUrl('data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==')
      const protoParamResult = parseAiDataUrl('data:__proto__;constructor=1;base64,YWJj')

      expect(htmlResult).toEqual({
        mime: 'text/html',
        base64: 'PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg=='
      })
      expect(protoParamResult).toEqual({
        mime: '__proto__',
        base64: 'YWJj'
      })
      expect(({} as Record<string, unknown>).constructor).toBe(Object)
    })

    it('handles pathological parameter sequences in linear time without ReDoS backtracking', () => {
      const pathologicalBase64Tokens = `data:text/plain${';base64'.repeat(50_000)}`
      const pathologicalSemicolons = `data:${';'.repeat(50_000)}`
      const start = performance.now()

      expect(parseAiDataUrl(pathologicalBase64Tokens)).toBeUndefined()
      expect(parseAiDataUrl(pathologicalSemicolons)).toBeUndefined()

      expect(performance.now() - start).toBeLessThan(500)
    })

    it('handles Unicode characters inside RFC 2397 parameters and base64-encoded multilingual payloads', () => {
      const unicodePayload = Buffer.from('Привет, tiếng Việt (Nguyễn), 你好 🚀').toString('base64')
      const dataUrl = `data:text/plain;charset=utf-8;name=Отчёт_Nguyễn_🚀.txt;base64,${unicodePayload}`

      expect(parseAiDataUrl(dataUrl)).toEqual({
        mime: 'text/plain',
        base64: unicodePayload
      })
    })
  })
})
