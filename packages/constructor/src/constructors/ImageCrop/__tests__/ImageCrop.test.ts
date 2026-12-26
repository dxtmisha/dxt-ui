// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref, type App } from 'vue'

import { ImageCropDesign } from '../ImageCropDesign'
import type { CropAreaCoordinator } from '../../CropArea'
import type { ImageCropProps } from '../props'
import type { ImageCropClasses, ImageCropComponents, ImageCropExpose } from '../types'

const MockImage = defineComponent({
  name: 'MockImage',
  props: {
    value: { type: [String, Object], default: undefined },
    alt: { type: String, default: undefined },
    disabled: { type: Boolean, default: false }
  },
  emits: ['load'],
  setup(props, { emit }) {
    return () => h('img', {
      'data-testid': 'mock-image',
      'src': typeof props.value === 'string' ? props.value : '',
      'alt': props.alt,
      'onClick': () => emit('load', {
        type: 'img',
        image: { width: 1200, height: 600, image: {} as HTMLImageElement, src: 'demo.jpg' }
      })
    })
  }
})

const MockCropArea = defineComponent({
  name: 'MockCropArea',
  props: {
    value: { type: Array, default: undefined },
    modelValue: { type: Array, default: undefined },
    disabled: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false }
  },
  emits: ['resize'],
  setup(props, { emit }) {
    return () => h('div', {
      'data-testid': 'mock-crop-area',
      'data-coords': JSON.stringify(props.modelValue ?? props.value ?? []),
      'onClick': () => emit('resize', {
        direction: 'top',
        value: 10,
        coordinator: [10, 20, 30, 40]
      })
    })
  }
})

const MockProgress = defineComponent({
  name: 'MockProgress',
  setup() {
    return () => h('div', { 'data-testid': 'mock-progress' })
  }
})

describe('ImageCrop (Integration)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  const mountImageCrop = (
    props: ImageCropProps = {},
    attrs: Record<string, unknown> = {},
    withSlot: boolean = false
  ) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const emitted: Record<string, unknown[][]> = {}
    const recordEmit = (name: string, ...args: unknown[]) => {
      if (!emitted[name]) {
        emitted[name] = []
      }
      emitted[name].push(args)
    }

    const Component = defineComponent({
      inheritAttrs: false,
      props: {
        image: { type: [String, Object], default: undefined },
        value: { type: Array, default: undefined },
        modelValue: { type: Array, default: undefined },
        alt: { type: String, default: undefined },
        disabled: { type: Boolean, default: false },
        readonly: { type: Boolean, default: false },
        imageAttrs: { type: Object, default: undefined },
        cropAreaAttrs: { type: Object, default: undefined }
      },
      emits: ['load', 'resize', 'update:value', 'update:modelValue'],
      setup(componentProps) {
        const design = new ImageCropDesign<
          ImageCropComponents,
          ImageCropExpose,
          ImageCropClasses,
          ImageCropProps
        >(
          'd1.imageCrop',
          componentProps as Readonly<ImageCropProps>,
          {
            emits: recordEmit as never,
            classes: computed(() => ({ main: { 'd1-imageCrop': true } })),
            components: {
              image: MockImage,
              cropArea: MockCropArea,
              progress: MockProgress
            }
          }
        )

        return design.render()
      }
    })

    const app = createApp({
      render: () => h(
        Component,
        // The listeners of ModelProps allow an array, which the typed overload of h() does not accept
        { ...props, ...attrs } as Record<string, unknown>,
        withSlot ? { default: () => h('span', { 'data-testid': 'custom-overlay' }, 'Overlay') } : undefined
      )
    })

    app.mount(container)
    mountedApps.push({ app, container })

    return {
      container,
      rootElement: container.firstElementChild as HTMLElement,
      emitted
    }
  }

  it('should render body, image, cropArea, and default slot', () => {
    const { rootElement } = mountImageCrop(
      {
        image: 'sample.jpg',
        alt: 'Preview',
        value: [10, 10, 10, 10]
      },
      { 'class': 'custom-crop', 'data-custom': 'yes' },
      true
    )

    expect(rootElement.classList.contains('d1-imageCrop')).toBe(true)
    expect(rootElement.classList.contains('custom-crop')).toBe(true)
    expect(rootElement.getAttribute('data-custom')).toBe('yes')
    expect(rootElement.querySelector('.d1-imageCrop__body')).not.toBeNull()
    expect(rootElement.querySelector('[data-testid="mock-image"]')?.getAttribute('alt')).toBe('Preview')
    expect(rootElement.querySelector('[data-testid="mock-crop-area"]')).not.toBeNull()
    expect(rootElement.querySelector('[data-testid="custom-overlay"]')?.textContent).toBe('Overlay')
  })

  it('should hide cropArea in readonly mode and set aria-disabled when disabled', () => {
    const { rootElement } = mountImageCrop({
      image: 'sample.jpg',
      disabled: true,
      readonly: true
    })

    expect(rootElement.getAttribute('aria-disabled')).toBe('true')
    expect(rootElement.getAttribute('aria-busy')).toBe('true')
    expect(rootElement.querySelector('[data-testid="mock-image"]')).not.toBeNull()
    expect(rootElement.querySelector('[data-testid="mock-crop-area"]')).toBeNull()
  })

  it('should update CSS aspect ratio styles on image load and emit model updates on cropArea resize', async () => {
    const { rootElement, emitted } = mountImageCrop({
      image: 'sample.jpg',
      value: [0, 0, 0, 0]
    })

    expect(rootElement.getAttribute('aria-busy')).toBe('true')
    expect(rootElement.querySelector('[data-testid="mock-progress"]')?.getAttribute('visible')).toBe('true')

    ;(rootElement.querySelector('[data-testid="mock-image"]') as HTMLElement).click()
    await nextTick()
    expect(emitted.load).toBeTruthy()
    expect(rootElement.getAttribute('aria-busy')).toBeNull()
    expect(rootElement.style.getPropertyValue('--d1-imageCrop-sys-aspect-ratio')).toBe('1200 / 600')
    expect(rootElement.querySelector('[data-testid="mock-progress"]')?.getAttribute('visible')).toBe('false')

    ;(rootElement.querySelector('[data-testid="mock-crop-area"]') as HTMLElement).click()
    await nextTick()
    expect(emitted['update:value']?.[0]).toEqual([[10, 20, 30, 40]])
    expect(emitted['update:modelValue']?.[0]).toEqual([[10, 20, 30, 40]])
    expect(emitted.resize).toBeTruthy()
  })

  it('should propagate updates through parent v-model feedback loop and compose imageAttrs/cropAreaAttrs handlers', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)

    const coordinator = ref<CropAreaCoordinator>([5, 5, 5, 5])
    const image = ref<string>('first.jpg')
    const readonly = ref(false)
    const userOnLoad = vi.fn()
    const userOnResize = vi.fn()

    const Component = defineComponent({
      inheritAttrs: false,
      props: {
        image: { type: [String, Object], default: undefined },
        modelValue: { type: Array, default: undefined },
        readonly: { type: Boolean, default: false },
        imageAttrs: { type: Object, default: undefined },
        cropAreaAttrs: { type: Object, default: undefined }
      },
      emits: ['load', 'resize', 'update:value', 'update:modelValue'],
      setup(componentProps, { emit }) {
        const design = new ImageCropDesign<
          ImageCropComponents,
          ImageCropExpose,
          ImageCropClasses,
          ImageCropProps
        >(
          'd1.imageCrop',
          componentProps as Readonly<ImageCropProps>,
          {
            emits: emit as never,
            classes: computed(() => ({ main: { 'd1-imageCrop': true } })),
            components: {
              image: MockImage,
              cropArea: MockCropArea,
              progress: MockProgress
            }
          }
        )

        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Component, {
        'image': image.value,
        'modelValue': coordinator.value,
        'readonly': readonly.value,
        'imageAttrs': { onLoad: userOnLoad },
        'cropAreaAttrs': { onResize: userOnResize },
        'onUpdate:modelValue': (next: CropAreaCoordinator) => {
          coordinator.value = next
        }
      })
    })

    app.mount(container)
    mountedApps.push({ app, container })

    const rootElement = container.firstElementChild as HTMLElement
    expect(rootElement.querySelector('[data-testid="mock-crop-area"]')?.getAttribute('data-coords')).toBe('[5,5,5,5]')

    ;(rootElement.querySelector('[data-testid="mock-crop-area"]') as HTMLElement).click()
    await nextTick()
    expect(coordinator.value).toEqual([10, 20, 30, 40])
    expect(rootElement.querySelector('[data-testid="mock-crop-area"]')?.getAttribute('data-coords')).toBe('[10,20,30,40]')
    expect(userOnResize).toHaveBeenCalledTimes(1)

    ;(rootElement.querySelector('[data-testid="mock-image"]') as HTMLElement).click()
    await nextTick()
    expect(userOnLoad).toHaveBeenCalledTimes(1)
    expect(rootElement.style.getPropertyValue('--d1-imageCrop-sys-aspect-ratio')).toBe('1200 / 600')

    image.value = 'second.jpg'
    await nextTick()
    expect(rootElement.style.getPropertyValue('--d1-imageCrop-sys-aspect-ratio')).toBe('')
    expect(rootElement.getAttribute('aria-busy')).toBe('true')

    readonly.value = true
    await nextTick()
    expect(rootElement.querySelector('[data-testid="mock-crop-area"]')).toBeNull()
  })
})
