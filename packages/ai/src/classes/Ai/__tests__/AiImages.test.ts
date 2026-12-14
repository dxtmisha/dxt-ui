import { ErrorCenter } from '@dxtmisha/functional-basic'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiConfig } from '../AiConfig'
import { AiImages } from '../AiImages'
import { AI_IMAGE_COMPRESS_MAX_SIZE, type AiImageItem } from '../../../types/aiTypes'

const { resizeImageMock } = vi.hoisted(() => ({
  resizeImageMock: vi.fn()
}))

vi.mock('@dxtmisha/functional-basic', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/functional-basic')>()
  return {
    ...actual,
    resizeImage: resizeImageMock
  }
})

describe('AiImages', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Inherited file operations and compression)', () => {
    it('adds, returns defensive copies, converts to FilePart[], and resets images', () => {
      const images = new AiImages(new AiConfig())

      images
        .add({ mime: 'image/png', base64: 'abc' })
        .add({ mime: 'image/jpeg', url: 'https://example.com/pic.jpg' })

      expect(images.get()).toEqual([
        { mime: 'image/png', base64: 'abc' },
        { mime: 'image/jpeg', url: 'https://example.com/pic.jpg' }
      ])

      const snapshot = images.get()
      snapshot.push({ mime: 'image/webp', base64: 'mutated' })
      snapshot[0]!.mime = 'image/gif'
      expect(images.get()).toEqual([
        { mime: 'image/png', base64: 'abc' },
        { mime: 'image/jpeg', url: 'https://example.com/pic.jpg' }
      ])

      expect(images.toParts()).toEqual([
        { type: 'file', mediaType: 'image/png', data: 'abc' },
        { type: 'file', mediaType: 'image/jpeg', data: new URL('https://example.com/pic.jpg') }
      ])

      images.reset()
      expect(images.get()).toEqual([])
      expect(images.toParts()).toEqual([])
    })

    it('compresses accumulated images via resizeImage using AiConfig compression options', async () => {
      resizeImageMock
        .mockResolvedValueOnce('data:image/jpeg;base64,compressedBase64')
        .mockResolvedValueOnce('https://example.com/unchanged.jpg')
        .mockResolvedValueOnce('https://cdn.example.com/resized.webp')

      const config = new AiConfig({ compress: { maxSize: 800, mime: 'image/jpeg' } })
      const images = new AiImages(config)

      images
        .add({ mime: 'image/png', base64: 'rawPng' })
        .add({ mime: 'image/jpeg', url: 'https://example.com/unchanged.jpg' })
        .add({ mime: 'image/png', url: 'https://example.com/original.png' })

      const result = await images.compress()

      expect(result).toBe(images)
      expect(resizeImageMock).toHaveBeenNthCalledWith(1, 'data:image/png;base64,rawPng', 800, 'image/jpeg')
      expect(resizeImageMock).toHaveBeenNthCalledWith(2, 'https://example.com/unchanged.jpg', 800, 'image/jpeg')
      expect(resizeImageMock).toHaveBeenNthCalledWith(3, 'https://example.com/original.png', 800, 'image/jpeg')
      expect(images.get()).toEqual([
        { mime: 'image/jpeg', base64: 'compressedBase64' },
        { mime: 'image/jpeg', url: 'https://example.com/unchanged.jpg' },
        { mime: 'image/jpeg', url: 'https://cdn.example.com/resized.webp' }
      ])
    })

    it('preserves existing data: prefix, optional filename, and multiline base64 payloads, exposing exact return types', async () => {
      resizeImageMock
        .mockResolvedValueOnce('data:image/webp;base64,compressed\r\nWebp')
        .mockResolvedValueOnce('https://cdn.example.com/screen.webp')

      const images = new AiImages(new AiConfig({ compress: { maxSize: 640, mime: 'image/webp' } }))
      const compressed = await images.compressItem({
        mime: 'image/png',
        filename: 'mockup-desktop.png',
        base64: 'data:image/png;base64,alreadyPrefixed'
      })
      const compressedUrl = await images.compressItem({
        mime: 'image/png',
        filename: 'mockup-mobile.png',
        url: 'https://example.com/screen.png'
      })

      expectTypeOf(compressed).toEqualTypeOf<AiImageItem>()
      expect(resizeImageMock).toHaveBeenNthCalledWith(1, 'data:image/png;base64,alreadyPrefixed', 640, 'image/webp')
      expect(compressed).toEqual({
        mime: 'image/webp',
        filename: 'mockup-desktop.png',
        base64: 'compressed\r\nWebp'
      })
      expect(compressedUrl).toEqual({
        mime: 'image/webp',
        filename: 'mockup-mobile.png',
        url: 'https://cdn.example.com/screen.webp'
      })
    })
  })

  describe('Boundary values, fallbacks, and error resilience', () => {
    it('skips resizeImage on empty list, empty base64, whitespace url, or missing source', async () => {
      const images = new AiImages(new AiConfig({ compress: true }))

      await images.compress()
      expect(resizeImageMock).not.toHaveBeenCalled()

      expect(await images.compressItem({ mime: 'image/png' })).toEqual({ mime: 'image/png' })
      expect(await images.compressItem({ mime: 'image/png', base64: '' })).toEqual({ mime: 'image/png', base64: '' })
      expect(await images.compressItem({ mime: 'image/png', url: '   ' })).toEqual({ mime: 'image/png', url: '   ' })
      expect(resizeImageMock).not.toHaveBeenCalled()
    })

    it('falls back to AI_IMAGE_COMPRESS_MAX_SIZE when maxSize is 0, negative, NaN, or Infinity', async () => {
      resizeImageMock.mockResolvedValue('data:image/png;base64,resized')

      const images = new AiImages(new AiConfig())
      const item: AiImageItem = { mime: 'image/png', base64: 'raw' }

      for (const invalidSize of [0, -100, Number.NaN, Number.POSITIVE_INFINITY]) {
        await images.compressItem(item, { maxSize: invalidSize })
        expect(resizeImageMock).toHaveBeenLastCalledWith(
          'data:image/png;base64,raw',
          AI_IMAGE_COMPRESS_MAX_SIZE,
          'image/png'
        )
      }
    })

    it('returns original item when resizeImage returns empty or throws, logging errors via ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      resizeImageMock
        .mockResolvedValueOnce('')
        .mockRejectedValueOnce(new Error('Canvas unavailable'))

      const images = new AiImages(new AiConfig({ compress: true }))
      const first: AiImageItem = { mime: 'image/png', base64: 'firstRaw' }
      const second: AiImageItem = { mime: 'image/jpeg', url: 'https://example.com/broken.jpg' }

      images.add(first).add(second)
      await images.compress()

      expect(images.get()).toEqual([first, second])
      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'ai-images',
        code: 'compress'
      }))
    })
  })
})
