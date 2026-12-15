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

    it('parses RFC 2397 parameterized, uppercase, and MIME-less data URLs consistently via parseAiDataUrl', async () => {
      resizeImageMock
        .mockResolvedValueOnce('data:image/webp;charset=utf-8;base64,paramPayload')
        .mockResolvedValueOnce('DATA:IMAGE/AVIF;BASE64,upperPayload')
        .mockResolvedValueOnce('data:;base64,mimeLessPayload')

      const images = new AiImages(new AiConfig({ compress: { maxSize: 512, mime: 'image/jpeg' } }))

      const parameterized = await images.compressItem({
        mime: 'image/png',
        base64: '  data:image/png;base64,paddedInput  '
      })
      const uppercase = await images.compressItem({
        mime: 'image/png',
        base64: 'DATA:image/png;base64,upperInput'
      })
      const mimeLess = await images.compressItem({
        mime: 'image/png',
        filename: 'fallback-mime.jpg',
        base64: 'rawPayload'
      })

      expect(resizeImageMock).toHaveBeenNthCalledWith(1, 'data:image/png;base64,paddedInput', 512, 'image/jpeg')
      expect(resizeImageMock).toHaveBeenNthCalledWith(2, 'data:image/png;base64,upperInput', 512, 'image/jpeg')
      expect(parameterized).toEqual({
        mime: 'image/webp',
        base64: 'paramPayload'
      })
      expect(uppercase).toEqual({
        mime: 'IMAGE/AVIF',
        base64: 'upperPayload'
      })
      expect(mimeLess).toEqual({
        mime: 'image/jpeg',
        filename: 'fallback-mime.jpg',
        base64: 'mimeLessPayload'
      })
    })
  })

  describe('Boundary values, fallbacks, and error resilience', () => {
    it('skips resizeImage on empty list, empty or whitespace base64, whitespace url, or missing source', async () => {
      const images = new AiImages(new AiConfig({ compress: true }))

      await images.compress()
      expect(resizeImageMock).not.toHaveBeenCalled()

      expect(await images.compressItem({ mime: 'image/png' })).toEqual({ mime: 'image/png' })
      expect(await images.compressItem({ mime: 'image/png', base64: '' })).toEqual({ mime: 'image/png', base64: '' })
      expect(await images.compressItem({ mime: 'image/png', base64: ' \t\n ' })).toEqual({ mime: 'image/png', base64: ' \t\n ' })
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

    it('trims options.mime, falls back to image.mime on blank options.mime, and prefers trimmed url over base64', async () => {
      resizeImageMock
        .mockResolvedValueOnce('https://cdn.example.com/trimmed.webp')
        .mockResolvedValueOnce('data:image/png;base64,keptMime')

      const images = new AiImages(new AiConfig())

      const withTrimmedOptions = await images.compressItem(
        { mime: 'image/png', url: '  https://example.com/photo.png  ', base64: 'ignoredBase64' },
        { maxSize: 400, mime: '  image/webp  ' }
      )
      const withBlankMime = await images.compressItem(
        { mime: 'image/png', base64: 'rawData' },
        { maxSize: 400, mime: '   ' }
      )

      expect(resizeImageMock).toHaveBeenNthCalledWith(1, 'https://example.com/photo.png', 400, 'image/webp')
      expect(resizeImageMock).toHaveBeenNthCalledWith(2, 'data:image/png;base64,rawData', 400, 'image/png')
      expect(withTrimmedOptions).toEqual({
        mime: 'image/webp',
        url: 'https://cdn.example.com/trimmed.webp'
      })
      expect(withBlankMime).toEqual({
        mime: 'image/png',
        base64: 'keptMime'
      })
    })

    it('returns original item when resizeImage returns empty, whitespace, or throws, logging errors via ErrorCenter', async () => {
      const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
      resizeImageMock
        .mockResolvedValueOnce('')
        .mockResolvedValueOnce('   \n\t  ')
        .mockRejectedValueOnce(new Error('Canvas unavailable'))

      const images = new AiImages(new AiConfig({ compress: true }))
      const first: AiImageItem = { mime: 'image/png', base64: 'firstRaw' }
      const second: AiImageItem = { mime: 'image/webp', base64: 'secondRaw' }
      const third: AiImageItem = { mime: 'image/jpeg', url: 'https://example.com/broken.jpg' }

      images.add(first).add(second).add(third)
      await images.compress()

      expect(images.get()).toEqual([first, second, third])
      expect(errorSpy).toHaveBeenCalledTimes(1)
      expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
        group: 'ai-images',
        code: 'compress'
      }))
    })
  })

  describe('Immutability, Unicode filenames, instance isolation, and async lifecycle', () => {
    it('does not mutate caller inputs, isolates instances, and preserves Unicode filenames', async () => {
      resizeImageMock.mockResolvedValueOnce('data:image/webp;base64,compressedUnicode')

      const imagesFirst = new AiImages(new AiConfig({ compress: { maxSize: 720, mime: 'image/webp' } }))
      const imagesSecond = new AiImages(new AiConfig())
      const originalItem: AiImageItem = {
        mime: 'image/png',
        filename: 'макет-ảnh-tiếng-Việt-日本語-🚀.png',
        base64: 'rawUnicode'
      }
      const options = { maxSize: 720, mime: 'image/webp' }

      imagesFirst.add(originalItem)
      const compressed = await imagesFirst.compressItem(originalItem, options)

      expect(originalItem).toEqual({
        mime: 'image/png',
        filename: 'макет-ảnh-tiếng-Việt-日本語-🚀.png',
        base64: 'rawUnicode'
      })
      expect(options).toEqual({ maxSize: 720, mime: 'image/webp' })
      expect(compressed).toEqual({
        mime: 'image/webp',
        filename: 'макет-ảnh-tiếng-Việt-日本語-🚀.png',
        base64: 'compressedUnicode'
      })
      expect(imagesSecond.get()).toEqual([])
    })

    it('does not resurrect cleared items if reset() is called during compress() and preserves items added concurrently', async () => {
      let resolveFirst!: (value: string) => void
      const firstPromise = new Promise<string>((resolve) => {
        resolveFirst = resolve
      })

      resizeImageMock.mockReturnValueOnce(firstPromise)

      const imagesReset = new AiImages(new AiConfig({ compress: true }))
      imagesReset.add({ mime: 'image/png', base64: 'beforeReset' })

      const compressResetPromise = imagesReset.compress()
      imagesReset.reset()
      resolveFirst('data:image/jpeg;base64,staleCompressed')
      await compressResetPromise

      expect(imagesReset.get()).toEqual([])

      let resolveSecond!: (value: string) => void
      const secondPromise = new Promise<string>((resolve) => {
        resolveSecond = resolve
      })

      resizeImageMock.mockReturnValueOnce(secondPromise)

      const imagesConcurrentAdd = new AiImages(new AiConfig({ compress: true }))
      imagesConcurrentAdd.add({ mime: 'image/png', base64: 'initialItem' })

      const compressAddPromise = imagesConcurrentAdd.compress()
      imagesConcurrentAdd.add({ mime: 'image/jpeg', base64: 'addedDuringCompress' })
      resolveSecond('data:image/webp;base64,compressedInitial')
      await compressAddPromise

      expect(imagesConcurrentAdd.get()).toEqual([
        { mime: 'image/webp', base64: 'compressedInitial' },
        { mime: 'image/jpeg', base64: 'addedDuringCompress' }
      ])
    })
  })
})
