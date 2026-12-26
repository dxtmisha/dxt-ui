// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ImageCrop } from '../ImageCrop'
import type { ImageEventData } from '../../Image'
import type { ImageCropProps } from '../props'

describe('ImageCrop (Unit)', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should instantiate dependencies lazily and respect canCreate guards without allocating cropImage', () => {
    const elementRef = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const props = reactive<ImageCropProps>({
      value: [5, 10, 15, 20],
      disabled: false,
      readonly: true
    })

    const scope = effectScope()
    let instance!: ImageCrop

    scope.run(() => {
      instance = new ImageCrop(
        props,
        elementRef,
        new DesignName('d1.imageCrop')
      )
    })

    expect(instance.hasInstance('cropArea')).toBe(false)
    expect(instance.hasInstance('cropImage')).toBe(false)
    expect(instance.hasInstance('image')).toBe(false)
    expect(instance.hasInstance('model')).toBe(false)
    expect(instance.hasInstance('progress')).toBe(false)

    // Guarded callInstance skips disabled/absent features including cropImage
    expect(instance.callInstance('cropArea', () => true, false)).toBe(false)
    expect(instance.callInstance('image', () => true, false)).toBe(false)
    expect(instance.callInstance('progress', () => true, false)).toBe(false)

    expect(instance.hasInstance('cropArea')).toBe(false)
    expect(instance.hasInstance('cropImage')).toBe(false)
    expect(instance.hasInstance('image')).toBe(false)
    expect(instance.hasInstance('progress')).toBe(false)

    expect(instance.aria).toEqual({})
    expect(instance.hasInstance('cropImage')).toBe(false)
    expect(instance.styles).toEqual({})
    expect(instance.hasInstance('cropImage')).toBe(true)

    scope.stop()
  })

  it('should keep cropImage lazy when reading image binds until onLoad fires', () => {
    const elementRef = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const props = reactive<ImageCropProps>({
      image: 'photo.jpg',
      alt: 'Avatar'
    })
    const emits = vi.fn()
    const scope = effectScope()
    let instance!: ImageCrop

    scope.run(() => {
      instance = new ImageCrop(
        props,
        elementRef,
        new DesignName('d1.imageCrop'),
        undefined,
        undefined,
        emits
      )
    })

    const imageBinds = instance.i('image').binds.value
    expect(instance.hasInstance('cropImage')).toBe(false)
    expect(imageBinds).toMatchObject({
      alt: 'Avatar',
      size: 'contain',
      static: true,
      tagImg: true
    })

    const payload: ImageEventData = {
      type: undefined,
      image: { width: 400, height: 200, image: {} as HTMLImageElement, src: 'photo.jpg' }
    }
    ;(imageBinds.onLoad as (event: ImageEventData) => void)(payload)

    expect(instance.hasInstance('cropImage')).toBe(true)
    expect(instance.styles).toEqual({
      '--d1-imageCrop-sys-aspect-ratio': '400 / 200',
      '--d1-imageCrop-sys-width': 'auto',
      '--d1-imageCrop-sys-height': 'auto'
    })
    expect(emits).toHaveBeenCalledWith('load', payload)

    scope.stop()
  })

  it('should compute aria-busy and aria-disabled while loading and handle load and resize events', () => {
    const elementRef = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const props = reactive<ImageCropProps>({
      image: 'photo.jpg',
      value: [0, 0, 0, 0],
      disabled: true
    })
    const emits = vi.fn()
    const scope = effectScope()
    let instance!: ImageCrop

    scope.run(() => {
      instance = new ImageCrop(
        props,
        elementRef,
        new DesignName('d1.imageCrop'),
        undefined,
        undefined,
        emits
      )
    })

    expect(instance.aria).toEqual({
      'aria-disabled': 'true',
      'aria-busy': 'true'
    })

    instance.i('cropImage').onLoad({
      type: undefined,
      image: {
        width: 1920,
        height: 1080,
        image: {} as HTMLImageElement,
        src: 'photo.jpg'
      }
    })

    expect(instance.aria).toEqual({ 'aria-disabled': 'true' })
    expect(instance.styles).toEqual({
      '--d1-imageCrop-sys-aspect-ratio': '1920 / 1080',
      '--d1-imageCrop-sys-width': 'auto',
      '--d1-imageCrop-sys-height': 'auto'
    })
    expect(emits).toHaveBeenCalledWith('load', expect.any(Object))

    const cropAreaBinds = instance.i('cropArea').binds.value
    const resizePayload = {
      direction: 'right',
      value: 20,
      coordinator: [0, 20, 0, 0]
    }
    cropAreaBinds.onResize?.(resizePayload as never)

    expect(emits).toHaveBeenCalledWith('update:value', [0, 20, 0, 0])
    expect(emits).toHaveBeenCalledWith('update:modelValue', [0, 20, 0, 0])
    expect(emits).toHaveBeenCalledWith('resize', resizePayload)

    scope.stop()
  })

  it('should create progress while image or File is loading and skip cropArea when cropAreaAttrs.readonly is true', () => {
    const file = new File(['data'], 'photo.png', { type: 'image/png' })
    const elementRef = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const props = reactive<ImageCropProps>({
      image: file as unknown as string,
      alt: 'Avatar',
      disabled: false,
      readonly: false,
      cropAreaAttrs: { readonly: true }
    })
    const scope = effectScope()
    let instance!: ImageCrop

    scope.run(() => {
      instance = new ImageCrop(
        props,
        elementRef,
        new DesignName('d1.imageCrop')
      )
    })

    expect(instance.callInstance('progress', () => true, false)).toBe(true)
    expect(instance.callInstance('image', () => true, false)).toBe(true)
    expect(instance.callInstance('cropArea', () => true, false)).toBe(false)
    expect(instance.aria).toEqual({
      'aria-disabled': 'true',
      'aria-busy': 'true'
    })

    instance.i('cropImage').onLoad({
      type: undefined,
      image: {
        width: 100,
        height: 100,
        image: {} as HTMLImageElement,
        src: 'blob:photo'
      }
    })

    expect(instance.i('cropImage').isLoading()).toBe(false)
    expect(instance.aria).toEqual({})
    scope.stop()
  })

  it('should accept constructor overrides via constructors DI parameter', () => {
    const elementRef = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const props = reactive<ImageCropProps>({ image: 'photo.jpg' })
    const mockEmit = vi.fn()

    class MockModel {
      emit = mockEmit
    }

    const scope = effectScope()
    let instance!: ImageCrop

    scope.run(() => {
      instance = new ImageCrop(
        props,
        elementRef,
        new DesignName('d1.imageCrop'),
        undefined,
        undefined,
        undefined,
        { model: MockModel as never }
      )
    })

    instance.i('model').emit([1, 2, 3, 4])
    expect(mockEmit).toHaveBeenCalledExactlyOnceWith([1, 2, 3, 4])

    scope.stop()
  })
})
