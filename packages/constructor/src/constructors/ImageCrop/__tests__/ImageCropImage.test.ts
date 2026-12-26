// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { effectScope, nextTick, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { ImageCropImage } from '../ImageCropImage'
import type { ImageEventData } from '../../Image'
import type { ImageCropProps } from '../props'

describe('ImageCropImage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should initialize with empty styles and loading state while image is set', () => {
    const props = reactive<ImageCropProps>({ image: 'photo.jpg' })
    const cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'))

    expect(cropImage.styles).toEqual({})
    expect(cropImage.isLoading()).toBe(true)
  })

  it('should treat File and ArrayBuffer image sources as loading', async () => {
    const file = new File(['pixels'], 'avatar.png', { type: 'image/png' })
    const buffer = new ArrayBuffer(8)

    const fileProps = reactive<ImageCropProps>({ image: { value: file } })
    const fileCrop = new ImageCropImage(fileProps, new DesignName('d1.imageCrop'))
    expect(fileCrop.isLoading()).toBe(true)

    const directFileProps = reactive<ImageCropProps>({ image: file as unknown as string })
    const directFileCrop = new ImageCropImage(directFileProps, new DesignName('d1.imageCrop'))
    expect(directFileCrop.isLoading()).toBe(true)

    const bufferProps = reactive<ImageCropProps>({ image: buffer as unknown as string })
    const scope = effectScope()
    let bufferCrop!: ImageCropImage

    scope.run(() => {
      bufferCrop = new ImageCropImage(bufferProps, new DesignName('d1.imageCrop'))
      bufferCrop.onMounted()
    })

    expect(bufferCrop.isLoading()).toBe(true)

    bufferProps.image = ''
    await nextTick()
    expect(bufferCrop.isLoading()).toBe(false)

    bufferProps.image = file as unknown as string
    await nextTick()
    expect(bufferCrop.isLoading()).toBe(true)

    scope.stop()
  })

  it('should not be loading when image is empty, omitted, or empty object', () => {
    expect(new ImageCropImage(reactive<ImageCropProps>({}), new DesignName('d1.imageCrop')).isLoading()).toBe(false)
    expect(new ImageCropImage(reactive<ImageCropProps>({ image: '' }), new DesignName('d1.imageCrop')).isLoading()).toBe(false)
    expect(new ImageCropImage(reactive<ImageCropProps>({ image: {} }), new DesignName('d1.imageCrop')).isLoading()).toBe(false)
  })

  it('should stop loading on load and restart loading when image changes', async () => {
    const props = reactive<ImageCropProps>({ image: 'first.jpg' })
    const scope = effectScope()
    let cropImage!: ImageCropImage

    scope.run(() => {
      cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'))
      cropImage.onMounted()
    })

    cropImage.onLoad({ type: undefined, image: { width: 10, height: 10, image: {} as HTMLImageElement, src: 'first.jpg' } })
    expect(cropImage.isLoading()).toBe(false)

    props.image = 'second.jpg'
    await nextTick()
    expect(cropImage.isLoading()).toBe(true)

    props.image = ''
    await nextTick()
    expect(cropImage.isLoading()).toBe(false)
    scope.stop()
  })

  it('should sync loading state and reset aspect ratio if image changes before mount', () => {
    const props = reactive<ImageCropProps>({ image: 'first.jpg' })
    const scope = effectScope()
    let cropImage!: ImageCropImage

    scope.run(() => {
      cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'))
      cropImage.onLoad({
        type: undefined,
        image: { width: 800, height: 400, image: {} as HTMLImageElement, src: 'first.jpg' }
      })
      expect(cropImage.styles).toEqual({
        '--d1-imageCrop-sys-aspect-ratio': '800 / 400',
        '--d1-imageCrop-sys-width': 'auto',
        '--d1-imageCrop-sys-height': 'auto'
      })

      props.image = 'second.jpg'
      cropImage.onMounted()
    })

    expect(cropImage.isLoading()).toBe(true)
    expect(cropImage.styles).toEqual({})

    scope.stop()
  })

  it('should preserve loaded state when mounted with unchanged image source', () => {
    const props = reactive<ImageCropProps>({ image: 'same.jpg' })
    const scope = effectScope()
    let cropImage!: ImageCropImage

    scope.run(() => {
      cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'))
      cropImage.onLoad({
        type: undefined,
        image: { width: 640, height: 480, image: {} as HTMLImageElement, src: 'same.jpg' }
      })
      cropImage.onMounted()
    })

    expect(cropImage.isLoading()).toBe(false)
    expect(cropImage.styles).toEqual({
      '--d1-imageCrop-sys-aspect-ratio': '640 / 480',
      '--d1-imageCrop-sys-width': 'auto',
      '--d1-imageCrop-sys-height': 'auto'
    })

    scope.stop()
  })

  it('should calculate aspect ratio styles and emit load for valid image dimensions', () => {
    const props = reactive<ImageCropProps>({ image: 'photo.jpg' })
    const emits = vi.fn()
    const cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'), emits)

    const payload: ImageEventData = {
      type: undefined,
      image: {
        width: 1600,
        height: 900,
        image: {} as HTMLImageElement,
        src: 'photo.jpg'
      }
    }

    cropImage.onLoad(payload)

    expect(cropImage.styles).toEqual({
      '--d1-imageCrop-sys-aspect-ratio': '1600 / 900',
      '--d1-imageCrop-sys-width': 'auto',
      '--d1-imageCrop-sys-height': 'auto'
    })
    expect(emits).toHaveBeenCalledWith('load', payload)
  })

  it('should clear loading state and reset aspect ratio on image error', () => {
    const props = reactive<ImageCropProps>({ image: 'broken.jpg' })
    const cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'))

    expect(cropImage.isLoading()).toBe(true)

    cropImage.onLoad({
      type: undefined,
      image: {
        width: 800,
        height: 600,
        image: {} as HTMLImageElement,
        src: 'broken.jpg'
      }
    })
    expect(cropImage.styles).toEqual({
      '--d1-imageCrop-sys-aspect-ratio': '800 / 600',
      '--d1-imageCrop-sys-width': 'auto',
      '--d1-imageCrop-sys-height': 'auto'
    })

    cropImage.onError()

    expect(cropImage.isLoading()).toBe(false)
    expect(cropImage.styles).toEqual({})
  })

  it('should ignore invalid, zero, negative, or non-finite dimensions and reset stale aspect ratio', () => {
    const props = reactive<ImageCropProps>({ image: 'photo.jpg' })
    const emits = vi.fn()
    const cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'), emits)

    cropImage.onLoad({ type: undefined, image: { width: 1000, height: 500, image: {} as HTMLImageElement, src: 'ok.jpg' } })
    expect(cropImage.styles).toEqual({
      '--d1-imageCrop-sys-aspect-ratio': '1000 / 500',
      '--d1-imageCrop-sys-width': 'auto',
      '--d1-imageCrop-sys-height': 'auto'
    })

    cropImage.onLoad({ type: undefined, image: { width: 0, height: 500, image: {} as HTMLImageElement, src: '' } })
    expect(cropImage.styles).toEqual({})

    cropImage.onLoad({ type: undefined, image: { width: -10, height: 500, image: {} as HTMLImageElement, src: '' } })
    expect(cropImage.styles).toEqual({})

    cropImage.onLoad({ type: undefined, image: { width: Number.NaN, height: 500, image: {} as HTMLImageElement, src: '' } })
    expect(cropImage.styles).toEqual({})

    cropImage.onLoad({ type: undefined, image: { width: Number.POSITIVE_INFINITY, height: 500, image: {} as HTMLImageElement, src: '' } })
    expect(cropImage.styles).toEqual({})

    expect(emits).toHaveBeenCalledTimes(5)
  })

  it('should not store aspectRatio when a late onLoad fires after image is cleared', async () => {
    const props = reactive<ImageCropProps>({ image: 'first.jpg' })
    const emits = vi.fn()
    const scope = effectScope()
    let cropImage!: ImageCropImage

    scope.run(() => {
      cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'), emits)
      cropImage.onMounted()
    })

    props.image = ''
    await nextTick()

    cropImage.onLoad({
      type: undefined,
      image: { width: 1200, height: 600, image: {} as HTMLImageElement, src: 'first.jpg' }
    })

    expect(cropImage.isLoading()).toBe(false)
    expect(cropImage.styles).toEqual({})
    expect(emits).toHaveBeenCalledTimes(1)

    scope.stop()
  })

  it('should stop watching image changes after scope disposal and onUnmounted', async () => {
    const props = reactive<ImageCropProps>({ image: '' })
    const scope = effectScope()
    let cropImage!: ImageCropImage

    scope.run(() => {
      cropImage = new ImageCropImage(props, new DesignName('d1.imageCrop'))
      cropImage.onMounted()
    })

    cropImage.stopAll()
    props.image = 'after-stop.jpg'
    await nextTick()

    expect(cropImage.isLoading()).toBe(false)
    scope.stop()
  })
})
