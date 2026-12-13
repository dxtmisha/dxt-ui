import { afterEach, describe, expect, it, vi } from 'vitest'
import { AiConfig } from '../AiConfig'
import { AiImages } from '../AiImages'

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
  })

  it('adds, returns defensive copy, converts to FilePart[], and resets images', () => {
    const images = new AiImages(new AiConfig())

    images
      .add({ mime: 'image/png', base64: 'abc' })
      .add({ mime: 'image/jpeg', url: 'https://example.com/pic.jpg' })

    expect(images.get()).toEqual([
      { mime: 'image/png', base64: 'abc' },
      { mime: 'image/jpeg', url: 'https://example.com/pic.jpg' }
    ])

    // Immutability of returned array
    images.get().push({ mime: 'image/webp', base64: 'mutated' })
    expect(images.get()).toHaveLength(2)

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

    const config = new AiConfig()
    const images = new AiImages(config)
    expect(config.isCompress()).toBe(false)
    expect(config.getCompress()).toEqual({})

    config.setCompress({ maxSize: 800, mime: 'image/jpeg' })
    expect(config.isCompress()).toBe(true)
    expect(config.getCompress()).toEqual({ maxSize: 800, mime: 'image/jpeg' })

    images
      .add({ mime: 'image/png', base64: 'rawPng' })
      .add({ mime: 'image/jpeg', url: 'https://example.com/unchanged.jpg' })

    await images.compress()

    expect(resizeImageMock).toHaveBeenNthCalledWith(1, 'data:image/png;base64,rawPng', 800, 'image/jpeg')
    expect(resizeImageMock).toHaveBeenNthCalledWith(2, 'https://example.com/unchanged.jpg', 800, 'image/jpeg')
    expect(images.get()).toEqual([
      { mime: 'image/jpeg', base64: 'compressedBase64' },
      { mime: 'image/jpeg', url: 'https://example.com/unchanged.jpg' }
    ])

    config.setCompress(false)
    expect(config.isCompress()).toBe(false)
    expect(config.getCompress()).toEqual({})
  })

  it('initializes automatic compression options from AiConfig constructor argument', async () => {
    resizeImageMock.mockResolvedValueOnce('data:image/webp;base64,compressedWebp')

    const optionsConfig = new AiConfig({ compress: { maxSize: 640, mime: 'image/webp' } })
    const withOptions = new AiImages(optionsConfig)
    withOptions.add({ mime: 'image/png', base64: 'raw' })
    await withOptions.compress()

    expect(optionsConfig.isCompress()).toBe(true)
    expect(optionsConfig.getCompress()).toEqual({ maxSize: 640, mime: 'image/webp' })
    expect(resizeImageMock).toHaveBeenCalledWith('data:image/png;base64,raw', 640, 'image/webp')

    const sharedConfig = new AiConfig({ compress: true })
    new AiImages(sharedConfig)
    expect(sharedConfig.isCompress()).toBe(true)
    expect(sharedConfig.getCompress()).toEqual({})

    sharedConfig.setCompress({ maxSize: 1024 })
    expect(sharedConfig.getCompress()).toEqual({ maxSize: 1024 })
  })
})
