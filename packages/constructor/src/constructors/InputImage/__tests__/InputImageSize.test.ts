// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { effectScope, nextTick, reactive, ref, type EffectScope, type Ref } from 'vue'
import * as functional from '@dxtmisha/functional'

import { ImageFile } from '../../Image/ImageFile'
import { InputImageSize } from '../InputImageSize'

import type { InputImageFiles } from '../InputImageFiles'
import type { InputImageProps } from '../props'

/** Mutable state of the files mock / Изменяемое состояние мока файлов */
type FilesState = {
  /** Image source / Источник изображения */
  src?: string
}

/**
 * Creates a reactive InputImageFiles mock exposing only the members used by InputImageSize.
 *
 * Создаёт реактивный мок InputImageFiles, содержащий только члены, используемые InputImageSize.
 * @param src initial image source / начальный источник изображения
 * @param file initial file object / начальный объект файла
 * @returns mock and its mutable state / мок и его изменяемое состояние
 */
const createFiles = (src?: string, file?: File) => {
  const state = reactive<FilesState>({ src })
  const fileRef: Ref<File | undefined> = ref(file)
  const files = {
    get src() {
      return state.src
    },
    file: fileRef
  } as unknown as InputImageFiles

  return { files, state, fileRef }
}

/**
 * Mocks image decoding with the given dimensions.
 *
 * Мокирует декодирование изображения с указанными размерами.
 * @param width decoded width / декодированная ширина
 * @param height decoded height / декодированная высота
 */
const mockCreateImage = (width: number, height: number): void => {
  vi.spyOn(ImageFile, 'createImage').mockResolvedValue({
    image: {} as HTMLImageElement,
    src: 'mock',
    width,
    height
  })
}

/**
 * Waits for pending microtasks, promises, and watchers without real timers.
 *
 * Ожидает завершения микрозадач, промисов и наблюдателей без реальных таймеров.
 */
const flush = async (): Promise<void> => {
  await nextTick()
  await Promise.resolve()
  await Promise.resolve()
}

describe('InputImageSize', () => {
  const scopes: EffectScope[] = []

  /**
   * Creates InputImageSize and triggers onMounted inside a tracked effectScope.
   *
   * Создаёт InputImageSize и запускает onMounted внутри отслеживаемой области effectScope.
   * @param props component properties / свойства компонента
   * @param files files mock / мок файлов
   * @returns InputImageSize instance / экземпляр InputImageSize
   */
  const createSize = (
    props: Partial<InputImageProps>,
    files: InputImageFiles
  ): InputImageSize => {
    const scope = effectScope()
    scopes.push(scope)
    let size!: InputImageSize

    scope.run(() => {
      size = new InputImageSize(props as Readonly<InputImageProps>, () => files)
      size.onMounted()
    })

    return size
  }

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(() => {
    while (scopes.length > 0) {
      scopes.pop()?.stop()
    }
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('size and file size calculation (Standard requirements)', () => {
    it('stays undefined without an image source and remains lazy before onMounted', async () => {
      const createImageSpy = vi.spyOn(ImageFile, 'createImage')
      const { files } = createFiles('https://example.com/lazy.jpg')
      const unmountedSize = new InputImageSize({} as Readonly<InputImageProps>, () => files)

      expect(createImageSpy).not.toHaveBeenCalled()
      expect(unmountedSize.get()).toBeUndefined()

      const emptyFiles = createFiles().files
      const size = createSize({}, emptyFiles)
      await flush()

      expect(size.get()).toBeUndefined()
      expect(size.getFileSize()).toBeUndefined()
      expect(createImageSpy).not.toHaveBeenCalled()
    })

    it('uses the largest dimension of a landscape image', async () => {
      mockCreateImage(1600, 900)
      const { files } = createFiles('https://example.com/landscape.jpg')
      const size = createSize({}, files)

      await flush()

      expect(size.get()).toBe(1600)
    })

    it('uses the largest dimension of a portrait image', async () => {
      mockCreateImage(600, 1200)
      const { files } = createFiles('https://example.com/portrait.jpg')
      const size = createSize({}, files)

      await flush()

      expect(size.get()).toBe(1200)
    })

    it('resets the size when the image cannot be decoded', async () => {
      vi.spyOn(ImageFile, 'createImage').mockResolvedValue(undefined)
      const { files } = createFiles('https://example.com/broken.jpg')
      const size = createSize({}, files)

      await flush()

      expect(size.get()).toBeUndefined()
    })

    it('resets previous size and does not throw when ImageFile.createImage rejects', async () => {
      const { files, state } = createFiles('https://example.com/initial.jpg')
      const createImageSpy = vi.spyOn(ImageFile, 'createImage')
      createImageSpy.mockResolvedValueOnce({
        image: {} as HTMLImageElement,
        src: 'mock',
        width: 1600,
        height: 900
      })

      const size = createSize({}, files)
      await flush()
      expect(size.get()).toBe(1600)

      createImageSpy.mockRejectedValueOnce(new Error('Image decode failure'))
      state.src = 'https://example.com/failing.jpg'
      await flush()

      expect(size.get()).toBeUndefined()
    })

    it.each([
      ['hello', 5],
      ['hell', 4],
      ['abc', 3],
      ['hello world test string', 23]
    ])('calculates the exact byte size of a base64 data URL payload "%s"', async (payload, expected) => {
      mockCreateImage(10, 10)
      const { files } = createFiles(`data:image/png;base64,${btoa(payload)}`)
      const size = createSize({}, files)

      await flush()

      expect(size.getFileSize()).toBe(expected)
    })

    it('handles case-insensitive base64 header and ignores non-base64 data URLs', async () => {
      mockCreateImage(10, 10)
      const { files, state } = createFiles(`data:image/png;BASE64,${btoa('hello')}`)
      const size = createSize({}, files)

      await flush()
      expect(size.getFileSize()).toBe(5)

      state.src = 'data:image/svg+xml,<svg viewBox="0,0,10,10"></svg>'
      await flush()
      expect(size.getFileSize()).toBeUndefined()

      state.src = 'data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E'
      await flush()
      expect(size.getFileSize()).toBeUndefined()
    })

    it('returns no file size for a data URL without payload', async () => {
      mockCreateImage(10, 10)
      const { files } = createFiles('data:image/png;base64,')
      const size = createSize({}, files)

      await flush()

      expect(size.getFileSize()).toBeUndefined()
    })

    it('returns no file size for a remote URL', async () => {
      mockCreateImage(10, 10)
      const { files } = createFiles('https://example.com/photo.jpg')
      const size = createSize({}, files)

      await flush()

      expect(size.getFileSize()).toBeUndefined()
    })

    it('prefers the File object size over the data URL payload and resets fileSize when src is cleared', async () => {
      mockCreateImage(1024, 768)
      const file = new File(['1234567890'], 'image.png', { type: 'image/png' })
      const { files, state } = createFiles(`data:image/png;base64,${btoa('abc')}`, file)
      const size = createSize({}, files)

      await flush()

      expect(size.get()).toBe(1024)
      expect(size.getFileSize()).toBe(10)

      state.src = undefined
      await flush()

      expect(size.get()).toBeUndefined()
      expect(size.getFileSize()).toBeUndefined()
    })

    it('supports direct update() calls with readonly tuple and without arguments', async () => {
      mockCreateImage(800, 600)
      const { files, state } = createFiles()
      const size = new InputImageSize({} as Readonly<InputImageProps>, () => files)

      const tuple = [`data:image/png;base64,${btoa('hello')}`, undefined] as const
      await size.update(tuple)

      expect(size.get()).toBe(800)
      expect(size.getFileSize()).toBe(5)

      state.src = undefined
      await size.update()

      expect(size.get()).toBeUndefined()
      expect(size.getFileSize()).toBeUndefined()
    })
  })

  describe('boundary values and falsy zero traps', () => {
    it('treats 0-byte File size as valid counter value across modes', async () => {
      vi.spyOn(ImageFile, 'createImage').mockResolvedValue(undefined)
      const emptyFile = new File([], 'empty.png', { type: 'image/png' })
      const { files } = createFiles('https://example.com/empty.png', emptyFile)

      const autoSize = createSize({}, files)
      const explicitSizeMode = createSize({ counterType: 'size' }, files)
      await flush()

      expect(autoSize.getFileSize()).toBe(0)
      expect(autoSize.getCounter()).toBe(0)
      expect(autoSize.isCounter()).toBe(true)
      expect(autoSize.getExtra()).toEqual({
        counter: 0,
        maxlength: undefined,
        counterShow: true
      })

      expect(explicitSizeMode.isCounter()).toBe(true)
      expect(explicitSizeMode.getCounter()).toBe(0)
    })

    it('treats 0px image dimension as valid counter value in pixel and auto modes', async () => {
      mockCreateImage(0, 0)
      const { files } = createFiles('https://example.com/zero.svg')

      const pixelSize = createSize({ counterType: 'pixel' }, files)
      const autoSize = createSize({ counterType: 'auto' }, files)
      await flush()

      expect(pixelSize.get()).toBe(0)
      expect(pixelSize.getCounter()).toBe(0)
      expect(pixelSize.isCounter()).toBe(true)

      expect(autoSize.getCounter()).toBe(0)
      expect(autoSize.isCounter()).toBe(true)
    })
  })

  describe('lifecycle, reactivity, concurrency, and SSR safety', () => {
    it('recalculates when the image source changes and stops watching on onUnmounted', async () => {
      mockCreateImage(300, 200)
      const { files, state } = createFiles()
      const size = createSize({}, files)

      await flush()
      expect(size.get()).toBeUndefined()

      state.src = `data:image/png;base64,${btoa('hello')}`
      await flush()

      expect(size.get()).toBe(300)
      expect(size.getFileSize()).toBe(5)

      state.src = undefined
      await flush()

      expect(size.get()).toBeUndefined()
      expect(size.getFileSize()).toBeUndefined()

      size.onUnmounted()
      state.src = `data:image/png;base64,${btoa('ignored')}`
      await flush()

      expect(size.get()).toBeUndefined()
      expect(size.getFileSize()).toBeUndefined()
    })

    it('supports remounting without duplicate watcher triggers', async () => {
      const createImageSpy = vi.spyOn(ImageFile, 'createImage').mockResolvedValue({
        image: {} as HTMLImageElement,
        src: 'mock',
        width: 500,
        height: 400
      })
      const { files, state } = createFiles('https://example.com/1.jpg')
      const size = createSize({}, files)

      await flush()
      expect(createImageSpy).toHaveBeenCalledTimes(1)

      size.onUnmounted()
      size.onMounted()
      await flush()
      expect(createImageSpy).toHaveBeenCalledTimes(2)

      state.src = 'https://example.com/2.jpg'
      await flush()
      expect(createImageSpy).toHaveBeenCalledTimes(3)
    })

    it('ignores stale createImage resolution after unmount', async () => {
      let resolveImage: (value: { image: HTMLImageElement, src: string, width: number, height: number }) => void = () => undefined
      vi.spyOn(ImageFile, 'createImage').mockImplementationOnce(() => new Promise((resolve) => {
        resolveImage = resolve
      }))

      const { files } = createFiles('https://example.com/slow.jpg')
      const size = createSize({}, files)

      size.onUnmounted()
      resolveImage({
        image: {} as HTMLImageElement,
        src: 'https://example.com/slow.jpg',
        width: 1920,
        height: 1080
      })
      await flush()

      expect(size.get()).toBeUndefined()
    })

    it('ignores stale createImage resolution when superseded by a newer update', async () => {
      let resolveSlow: (value: { image: HTMLImageElement, src: string, width: number, height: number }) => void = () => undefined
      const createImageSpy = vi.spyOn(ImageFile, 'createImage')
        .mockImplementationOnce(() => new Promise((resolve) => {
          resolveSlow = resolve
        }))
        .mockResolvedValueOnce({
          image: {} as HTMLImageElement,
          src: 'https://example.com/fast.jpg',
          width: 400,
          height: 300
        })

      const { files, state } = createFiles('https://example.com/slow.jpg')
      const size = createSize({}, files)

      state.src = 'https://example.com/fast.jpg'
      await flush()
      expect(size.get()).toBe(400)
      expect(createImageSpy).toHaveBeenCalledTimes(2)

      resolveSlow({
        image: {} as HTMLImageElement,
        src: 'https://example.com/slow.jpg',
        width: 1920,
        height: 1080
      })
      await flush()

      expect(size.get()).toBe(400)
    })

    it('recalculates when the file reference changes', async () => {
      mockCreateImage(300, 200)
      const { files, fileRef } = createFiles('https://example.com/photo.jpg')
      const size = createSize({}, files)

      await flush()
      expect(size.getFileSize()).toBeUndefined()

      fileRef.value = new File(['12345'], 'photo.png', { type: 'image/png' })
      await flush()

      expect(size.getFileSize()).toBe(5)
    })

    it('skips ImageFile.createImage during SSR when isDomRuntime returns false', async () => {
      vi.spyOn(functional, 'isDomRuntime').mockReturnValue(false)
      const createImageSpy = vi.spyOn(ImageFile, 'createImage')
      const file = new File(['123456'], 'ssr.png', { type: 'image/png' })
      const { files } = createFiles('https://example.com/ssr.jpg', file)

      const size = new InputImageSize({} as Readonly<InputImageProps>, () => files)
      await size.update()

      expect(createImageSpy).not.toHaveBeenCalled()
      expect(size.get()).toBeUndefined()
      expect(size.getFileSize()).toBe(6)
    })
  })

  describe('isFileSize', () => {
    it.each([
      [{}, false],
      [{ maxPixel: 1000 }, false],
      [{ maxFileSize: 1000 }, true],
      [{ maxFileSize: 1000, maxPixel: 1000 }, false]
    ])('returns the expected mode for %o', (props, expected) => {
      const { files } = createFiles()

      expect(createSize(props, files).isFileSize()).toBe(expected)
    })
  })

  describe('counter modes', () => {
    const file = new File(['12345'], 'image.png', { type: 'image/png' })

    it('hide: never shows the counter', async () => {
      mockCreateImage(1920, 1080)
      const { files } = createFiles('data:image/png;base64,eHh4', file)
      const size = createSize({ counterType: 'hide', maxPixel: 2000, maxFileSize: 5000 }, files)

      await flush()

      expect(size.isCounter()).toBe(false)
      expect(size.getCounter()).toBeUndefined()
      expect(size.getMaxlength()).toBeUndefined()
      expect(size.getExtra()).toEqual({
        counter: undefined,
        maxlength: undefined,
        counterShow: false
      })
    })

    it('pixel: shows the largest dimension against maxPixel and ignores fileSize alone', async () => {
      mockCreateImage(1920, 1080)
      const { files } = createFiles('data:image/png;base64,eHh4', file)
      const size = createSize({ counterType: 'pixel', maxPixel: 2000 }, files)

      await flush()

      expect(size.getExtra()).toEqual({
        counter: 1920,
        maxlength: 2000,
        counterShow: true
      })

      vi.spyOn(ImageFile, 'createImage').mockResolvedValue(undefined)
      const fileOnly = createFiles('https://example.com/broken.jpg', file).files
      const sizeWithoutDimensions = createSize({ counterType: 'pixel' }, fileOnly)
      await flush()

      expect(sizeWithoutDimensions.isCounter()).toBe(false)
      expect(sizeWithoutDimensions.getCounter()).toBeUndefined()
    })

    it('pixel: hides the counter without limit and image', () => {
      const { files } = createFiles()
      const size = createSize({ counterType: 'pixel' }, files)

      expect(size.isCounter()).toBe(false)
    })

    it('size: shows the file size against maxFileSize and ignores pixel dimensions alone', async () => {
      mockCreateImage(1920, 1080)
      const { files } = createFiles('data:image/png;base64,eHh4', file)
      const size = createSize({ counterType: 'size', maxFileSize: 5000 }, files)

      await flush()

      expect(size.getExtra()).toEqual({
        counter: 5,
        maxlength: 5000,
        counterShow: true
      })

      const remoteFiles = createFiles('https://example.com/photo.jpg').files
      const sizeWithoutFileSize = createSize({ counterType: 'size' }, remoteFiles)
      await flush()

      expect(sizeWithoutFileSize.isCounter()).toBe(false)
      expect(sizeWithoutFileSize.getCounter()).toBeUndefined()
    })

    it('size: hides the counter without limit and file', () => {
      const { files } = createFiles()
      const size = createSize({ counterType: 'size' }, files)

      expect(size.isCounter()).toBe(false)
    })

    it('auto: switches to file size mode when only maxFileSize is set', async () => {
      mockCreateImage(1920, 1080)
      const { files } = createFiles('data:image/png;base64,eHh4', file)
      const size = createSize({ counterType: 'auto', maxFileSize: 5000 }, files)

      await flush()

      expect(size.getExtra()).toEqual({
        counter: 5,
        maxlength: 5000,
        counterShow: true
      })
    })

    it('auto: uses pixel mode when maxPixel is set', async () => {
      mockCreateImage(1920, 1080)
      const { files } = createFiles('data:image/png;base64,eHh4', file)
      const size = createSize({ counterType: 'auto', maxPixel: 2000, maxFileSize: 5000 }, files)

      await flush()

      expect(size.getExtra()).toEqual({
        counter: 1920,
        maxlength: 2000,
        counterShow: true
      })
    })

    it('auto (default): falls back to the file size when the dimension is unknown', async () => {
      vi.spyOn(ImageFile, 'createImage').mockResolvedValue(undefined)
      const { files } = createFiles('data:image/png;base64,eHh4', file)
      const size = createSize({}, files)

      await flush()

      expect(size.getCounter()).toBe(5)
      expect(size.isCounter()).toBe(true)
      expect(size.getMaxlength()).toBeUndefined()
    })

    it('auto (default): hides the counter without limits and image', () => {
      const { files } = createFiles()
      const size = createSize({}, files)

      expect(size.isCounter()).toBe(false)
      expect(size.getCounter()).toBeUndefined()
    })
  })
})
