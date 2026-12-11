// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ImagePdf } from '../ImagePdf'
import { ImageFile } from '../ImageFile'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('ImagePdf', () => {
  describe('Standard functional requirements (Happy path)', () => {
    it.each([
      'document.pdf',
      'DOCUMENT.PDF',
      '../folder/document.pdf',
      'http://example.test/document.pdf',
      '//example.test/document.pdf',
      '/document.pdf',
      'https://example.test/document.pdf',
      '/document.pdf?token=test',
      '/document.pdf#page=2',
      '/document.PDF?token=test#page=2'
    ])('should recognize valid PDF path in %s', (source) => {
      expect(ImagePdf.isPdf(source)).toBe(true)
    })

    it('should recognize PDF files by MIME type', () => {
      expect(ImagePdf.isPdf(new File([], 'document', { type: 'application/pdf' }))).toBe(true)
      expect(ImagePdf.isPdf(new File([], 'document', { type: 'application/PDF' }))).toBe(true)
      expect(ImagePdf.isPdf(new File([], 'photo.png', { type: 'image/png' }))).toBe(false)
    })

    it.each([
      [
        '/document.pdf',
        '/document.pdf#toolbar=0&scrollbar=1'
      ],
      [
        '/document.pdf?token=test%2Fvalue',
        '/document.pdf?token=test%2Fvalue#toolbar=0&scrollbar=1'
      ],
      [
        '/document.pdf#page=2',
        '/document.pdf#page=2&toolbar=0&scrollbar=1'
      ],
      [
        '/document.pdf?token=test#page=2&zoom=100&nameddest=Chapter1',
        '/document.pdf?token=test#page=2&zoom=100&nameddest=Chapter1&toolbar=0&scrollbar=1'
      ],
      [
        '/document.pdf#',
        '/document.pdf#toolbar=0&scrollbar=1'
      ],
      [
        'https://example.test/document.pdf',
        'https://example.test/document.pdf#toolbar=0&scrollbar=1'
      ]
    ])('should preserve the source URL and append viewer parameters in %s', async (source, expected) => {
      expect(await ImagePdf.get(source)).toBe(expected)
    })

    it('should read a PDF File via ImageFile.getFileReader and append viewer parameters to the Data URL', async () => {
      const file = new File([], 'document.pdf', { type: 'application/pdf' })
      const readFile = vi.spyOn(ImageFile, 'getFileReader').mockResolvedValue('data:application/pdf;base64,AA')

      expect(await ImagePdf.get(file)).toBe('data:application/pdf;base64,AA#toolbar=0&scrollbar=1')
      expect(readFile).toHaveBeenCalledExactlyOnceWith(file)
    })
  })

  describe('PDF viewer source validation', () => {
    it.each([
      'data:text/html,%3Cscript%3Ealert(1)%3C%2Fscript%3E.pdf',
      '\u00a0DaTa:text/html,preview.pdf#page=1',
      'java\nscript:alert(1)//preview.pdf',
      'blob:https://example.test/document.pdf',
      'file:///private/document.pdf',
      'https://[invalid/document.pdf',
      'https://example.pdf',
      '/preview?filename=document.pdf',
      '/photo.png'
    ])('should reject %j for both detection and direct viewer access', async (source) => {
      expect.soft(ImagePdf.isPdf(source)).toBe(false)
      expect(await ImagePdf.get(source)).toBe('')
    })

    it('should reject an HTML file with a misleading MIME parameter', async () => {
      const file = new File(['<p>HTML</p>'], 'preview.pdf', { type: 'text/html;name=/pdf' })
      expect(ImagePdf.isPdf(file)).toBe(false)
      expect(await ImagePdf.get(file)).toBe('')
    })

    it('should validate strings without the browser File API', async () => {
      vi.stubGlobal('File', undefined)
      expect(ImagePdf.isPdf({})).toBe(false)
      expect(await ImagePdf.get('../docs/ảnh.PDF?download=1')).toBe('../docs/ảnh.PDF?download=1#toolbar=0&scrollbar=1')
    })
  })

  describe('Boundary values, fragment merging, and idempotency', () => {
    it('should merge viewer parameters idempotently without corrupting encoded destinations', async () => {
      const source = '/document.pdf?token=a%23b#nameddest=A%26B&zoom=125'
      const prepared = await ImagePdf.get(source)

      expect(prepared).toBe('/document.pdf?token=a%23b#nameddest=A%26B&zoom=125&toolbar=0&scrollbar=1')
      expect(await ImagePdf.get(prepared)).toBe(prepared)
    })

    it('should override duplicate viewer defaults without adding another fragment separator', async () => {
      const source = await ImagePdf.get('/document.pdf#page=2&toolbar=1&toolbar=2&scrollbar=0')

      expect(source).toBe('/document.pdf#page=2&toolbar=0&scrollbar=1')
      expect(source.match(/#/g)).toHaveLength(1)
    })

    it('should preserve remaining fragment text after the first hash separator', async () => {
      const source = await ImagePdf.get('/document.pdf#nameddest=Chapter#Section')

      expect(source).toBe('/document.pdf#nameddest=Chapter%23Section&toolbar=0&scrollbar=1')
      expect(source.match(/#/g)).toHaveLength(1)
    })
  })

  describe('Empty, non-PDF, and nullish inputs', () => {
    it.each([
      undefined,
      null,
      false,
      0,
      '',
      'photo.png',
      '/photo.png?file=document.pdf',
      '/photo.png#document.pdf',
      '/document.pdf/preview.png',
      {}
    ])('should reject non-PDF input %j in ImagePdf.isPdf()', (source) => {
      expect(ImagePdf.isPdf(source)).toBe(false)
    })

    it('should not create viewer fragments for an empty string source', async () => {
      expect(await ImagePdf.get('')).toBe('')
    })

    it('should not invoke FileReader for non-PDF File instances', async () => {
      const file = new File([], 'photo.png', { type: 'image/png' })
      const readFile = vi.spyOn(ImageFile, 'getFileReader')

      expect(await ImagePdf.get(file)).toBe('')
      expect(readFile).not.toHaveBeenCalled()
    })
  })

  describe('Error handling and FileReader failures', () => {
    it('should return an empty string when reading a PDF file yields an empty Data URL', async () => {
      const file = new File([], 'document.pdf', { type: 'application/pdf' })
      vi.spyOn(ImageFile, 'getFileReader').mockResolvedValue('')

      expect(await ImagePdf.get(file)).toBe('')
    })

    it('should propagate rejected file reads through the returned promise', async () => {
      const failure = new Error('PDF read failed')
      vi.spyOn(ImageFile, 'getFileReader').mockRejectedValue(failure)

      await expect(ImagePdf.get(new File([], 'document.pdf', { type: 'application/pdf' }))).rejects.toBe(failure)
    })
  })

  describe('Multilingual and Unicode support', () => {
    it.each([
      ['/документ.pdf', '/документ.pdf#toolbar=0&scrollbar=1'],
      ['/tài-liệu.pdf#page=1', '/tài-liệu.pdf#page=1&toolbar=0&scrollbar=1']
    ])('should recognize and format Unicode PDF URL %s', async (source, expected) => {
      expect(ImagePdf.isPdf(source)).toBe(true)
      expect(await ImagePdf.get(source)).toBe(expected)
    })
  })
})
