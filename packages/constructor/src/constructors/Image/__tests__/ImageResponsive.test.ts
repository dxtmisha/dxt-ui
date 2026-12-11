// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive, ref, type Ref } from 'vue'
import { ImageResponsive } from '../ImageResponsive'
import { ImageTypeValue, type ImageTypeItem } from '../basicTypes'
import type { ImageType } from '../ImageType'
import type { ImageProps } from '../props'
import { flushUpdates, loadImage, mountHelper } from './domFixtures'

/**
 * Creates a type helper returning a fixed source type.
 *
 * Создаёт помощник типа, возвращающий фиксированный тип источника.
 * @param type source type / тип источника
 * @returns type helper / помощник типа
 */
function createType(type: ImageTypeItem): ImageType {
  return { get: () => type } as unknown as ImageType
}

/**
 * Marks an image element as a fully loaded browser candidate.
 *
 * Помечает элемент изображения как полностью загруженный вариант, выбранный браузером.
 * @param image rendered image element / отображаемый элемент изображения
 * @param src selected source URL / URL выбранного источника
 * @param width intrinsic width / исходная ширина
 * @param height intrinsic height / исходная высота
 */
function completeImage(image: HTMLImageElement, src: string, width: number, height: number): void {
  Object.defineProperties(image, {
    complete: { configurable: true, value: true },
    currentSrc: { configurable: true, value: src },
    naturalWidth: { configurable: true, value: width },
    naturalHeight: { configurable: true, value: height }
  })
}

/**
 * Extracts the rendered element ref from responsive bindings.
 *
 * Извлекает ссылку на отображаемый элемент из адаптивных привязок.
 * @param responsive responsive helper / помощник адаптивного изображения
 * @returns rendered element ref / ссылка на отображаемый элемент
 */
function elementOf(responsive: ImageResponsive): Ref<HTMLImageElement | null> {
  return responsive.binds?.ref as Ref<HTMLImageElement | null>
}

describe('ImageResponsive', () => {
  describe('Static guard (ImageResponsive.is)', () => {
    it.each<[ImageProps, ImageTypeItem, boolean]>([
      [{ tagImg: true, picture: { 600: '/wide.png' } }, ImageTypeValue.image, true],
      [{ tagImg: true, picture: [{ srcset: '/wide.png' }] }, ImageTypeValue.image, true],
      [{ tagImg: true, srcset: '/wide.png 800w' }, ImageTypeValue.image, true],
      [{ tagImg: true, srcset: { '2x': '/retina.png' } }, ImageTypeValue.file, true],
      [{ tagImg: true, srcset: '/wide.png 800w' }, ImageTypeValue.array, true],
      [{ tagImg: true }, ImageTypeValue.image, false],
      [{ tagImg: false, srcset: '/wide.png 800w' }, ImageTypeValue.image, false],
      [{ srcset: '/wide.png 800w' }, ImageTypeValue.image, false],
      [{ tagImg: true, picture: { 600: '/wide.png' } }, ImageTypeValue.icon, false],
      [{ tagImg: true, srcset: '/wide.png 800w' }, ImageTypeValue.pdf, false],
      [{ tagImg: true, srcset: '/wide.png 800w' }, ImageTypeValue.color, false],
      [{ tagImg: true, srcset: '/wide.png 800w' }, undefined, false]
    ])('should activate browser selection for %j with type %s', (props, type, expected) => {
      expect(ImageResponsive.is(props, type)).toBe(expected)
    })
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should not invoke type() or emits() in constructor before onMounted is called', () => {
      const emits = vi.fn()
      const typeGetter = vi.fn(() => createType(ImageTypeValue.image))

      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        typeGetter,
        emits
      )

      expect(responsive).toBeDefined()
      expect(typeGetter).not.toHaveBeenCalled()
      expect(emits).not.toHaveBeenCalled()
    })

    it('should bind the element ref and load handlers while the browser selects the source', () => {
      const props = reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' })
      const responsive = new ImageResponsive(props, () => createType(ImageTypeValue.image))

      expect(responsive.is()).toBe(true)
      expect(responsive.binds?.ref).toBeDefined()
      expect(responsive.binds?.onLoad).toBe(responsive.onLoad)
      expect(responsive.binds?.onError).toBe(responsive.onLoad)

      props.srcset = undefined
      expect(responsive.is()).toBe(false)
      expect(responsive.binds).toBeUndefined()

      props.picture = { 600: '/wide.png' }
      expect(responsive.binds?.onLoad).toBe(responsive.onLoad)
    })

    it('should read the loaded candidate and reuse the cached selection while it is unchanged', () => {
      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        () => createType(ImageTypeValue.image)
      )
      const image = document.createElement('img')
      completeImage(image, '/wide.png', 600, 400)
      elementOf(responsive).value = image

      expect(responsive.selectedImage).toEqual({ image, src: '/wide.png', width: 600, height: 400 })

      responsive.onLoad()
      const selection = responsive.selectedImage
      expect(responsive.selectedImage).toBe(selection)

      Object.defineProperty(image, 'currentSrc', { configurable: true, value: '/small.png' })
      expect(responsive.selectedImage).not.toBe(selection)
      expect(responsive.selectedImage?.src).toBe('/small.png')
    })
  })

  describe('Browser candidate load events', () => {
    it('should forget a detached image and emit for a replacement with the same URL', async () => {
      const emits = vi.fn()
      const fixture = mountHelper(() => new ImageResponsive(
        { tagImg: true, srcset: '/wide.png 800w' },
        () => createType(ImageTypeValue.image),
        emits
      ))
      const element = elementOf(fixture.item)
      const first = document.createElement('img')
      completeImage(first, '/wide.png', 600, 400)
      element.value = first
      await flushUpdates()
      expect(fixture.item.selectedImage?.image).toBe(first)

      element.value = null
      await flushUpdates()
      expect(fixture.item.selectedImage).toBeUndefined()

      const second = document.createElement('img')
      completeImage(second, '/wide.png', 600, 400)
      element.value = second
      await flushUpdates()
      expect(fixture.item.selectedImage?.image).toBe(second)
      expect(emits).toHaveBeenCalledTimes(2)
    })

    it('should emit load once per new browser-selected candidate and ignore repeated loads', async () => {
      const emits = vi.fn()
      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, picture: [{ srcset: '/wide.png' }] }),
        () => createType(ImageTypeValue.image),
        emits
      )
      responsive.onMounted()

      const image = document.createElement('img')
      completeImage(image, '/wide.png', 600, 400)
      elementOf(responsive).value = image
      await flushUpdates()

      const wide = { image, src: '/wide.png', width: 600, height: 400 }
      expect(emits).toHaveBeenCalledExactlyOnceWith('load', { type: ImageTypeValue.image, image: wide })

      loadImage(image, 600, 400)
      responsive.onLoad()
      expect(emits).toHaveBeenCalledTimes(1)

      Object.defineProperty(image, 'currentSrc', { configurable: true, value: '/small.png' })
      loadImage(image, 320, 240)
      responsive.onLoad()

      const small = { image, src: '/small.png', width: 320, height: 240 }
      expect(emits).toHaveBeenCalledTimes(2)
      expect(emits).toHaveBeenLastCalledWith('load', { type: ImageTypeValue.image, image: small })
    })

    it('should emit for an image loaded before mounting and clear the selection on error', async () => {
      const emits = vi.fn()
      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        () => createType(ImageTypeValue.image),
        emits
      )
      const image = document.createElement('img')
      completeImage(image, '/wide.png', 600, 400)
      elementOf(responsive).value = image

      responsive.onMounted()
      await flushUpdates()
      expect(emits).toHaveBeenCalledExactlyOnceWith('load', {
        type: ImageTypeValue.image,
        image: { image, src: '/wide.png', width: 600, height: 400 }
      })

      Object.defineProperties(image, {
        naturalWidth: { configurable: true, value: 0 },
        naturalHeight: { configurable: true, value: 0 }
      })
      responsive.onLoad()
      expect(responsive.selectedImage).toBeUndefined()
      expect(emits).toHaveBeenCalledTimes(1)

      loadImage(image, 600, 400)
      responsive.onLoad()
      expect(emits).toHaveBeenCalledTimes(2)
    })

    it('should not emit while the source type stops being a decoded image', async () => {
      const emits = vi.fn()
      const currentType = ref<ImageTypeItem>(ImageTypeValue.image)
      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        () => createType(currentType.value),
        emits
      )
      responsive.onMounted()

      const image = document.createElement('img')
      completeImage(image, '/wide.png', 600, 400)
      elementOf(responsive).value = image
      await flushUpdates()
      expect(emits).toHaveBeenCalledTimes(1)

      currentType.value = ImageTypeValue.icon
      loadImage(image, 600, 400)
      responsive.onLoad()
      expect(emits).toHaveBeenCalledTimes(1)
    })
  })

  describe('Empty, nullish, and incomplete elements', () => {
    it('should expose no candidate and emit nothing without a rendered element', async () => {
      const emits = vi.fn()
      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        () => createType(ImageTypeValue.image),
        emits
      )
      responsive.onMounted()
      await flushUpdates()

      expect(responsive.selectedImage).toBeUndefined()
      responsive.onLoad()
      expect(emits).not.toHaveBeenCalled()
    })

    it.each([
      [false, '/wide.png', 600, 400],
      [true, '', 600, 400],
      [true, '/wide.png', 0, 400],
      [true, '/wide.png', 600, 0],
      [true, '/wide.png', 0, 0]
    ])('should ignore incomplete candidate complete=%s src=%j width=%s height=%s', async (complete, src, width, height) => {
      const emits = vi.fn()
      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        () => createType(ImageTypeValue.image),
        emits
      )
      responsive.onMounted()

      const image = document.createElement('img')
      Object.defineProperties(image, {
        complete: { configurable: true, value: complete },
        currentSrc: { configurable: true, value: src },
        naturalWidth: { configurable: true, value: width },
        naturalHeight: { configurable: true, value: height }
      })
      elementOf(responsive).value = image
      await flushUpdates()

      expect(responsive.selectedImage).toBeUndefined()
      expect(emits).not.toHaveBeenCalled()
    })
  })

  describe('Optional dependency and lifecycle safety', () => {
    it('should safely execute onMounted and onLoad when emits callback is undefined', () => {
      const responsive = new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        () => createType(ImageTypeValue.image),
        undefined
      )
      const image = document.createElement('img')
      completeImage(image, '/wide.png', 600, 400)
      elementOf(responsive).value = image

      expect(() => responsive.onMounted()).not.toThrow()
      expect(() => responsive.onLoad()).not.toThrow()
    })

    it('should stop watching the rendered element after unmount', async () => {
      const emits = vi.fn()
      const fixture = mountHelper(() => new ImageResponsive(
        reactive<ImageProps>({ tagImg: true, srcset: '/wide.png 800w' }),
        () => createType(ImageTypeValue.image),
        emits
      ))
      const image = document.createElement('img')
      completeImage(image, '/wide.png', 600, 400)
      elementOf(fixture.item).value = image
      await flushUpdates()
      expect(emits).toHaveBeenCalledTimes(1)

      fixture.unmount()
      const nextImage = document.createElement('img')
      completeImage(nextImage, '/small.png', 320, 240)
      elementOf(fixture.item).value = nextImage
      await flushUpdates()
      expect(emits).toHaveBeenCalledTimes(1)
    })
  })
})
