/** @vitest-environment node */
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createSSRApp, defineComponent, effectScope, h, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { DesignName, ServerStorage } from '@dxtmisha/functional'

import { ImageCrop } from '../ImageCrop'
import { ImageCropDesign } from '../ImageCropDesign'
import type { ImageCropProps } from '../props'
import type { ImageCropClasses, ImageCropComponents, ImageCropExpose } from '../types'

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

const SsrMockImage = defineComponent({
  name: 'SsrMockImage',
  props: { alt: { type: String, default: undefined } },
  setup(props) {
    return () => h('img', { alt: props.alt })
  }
})

const SsrMockCropArea = defineComponent({
  name: 'SsrMockCropArea',
  setup() {
    return () => h('div', { class: 'ssr-crop-area' })
  }
})

const SsrMockProgress = defineComponent({
  name: 'SsrMockProgress',
  setup() {
    return () => h('div', { class: 'ssr-progress' })
  }
})

describe('ImageCrop (SSR)', () => {
  it('should execute orchestrator and render valid SSR HTML without browser globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const scope = effectScope()
    scope.run(() => {
      const instance = new ImageCrop(
        reactive<ImageCropProps>({ image: 'photo.jpg', alt: 'Crop preview', disabled: true }),
        ref<HTMLDivElement | undefined>(),
        new DesignName('d1.imageCrop')
      )
      expect(instance.aria).toEqual({
        'aria-disabled': 'true',
        'aria-busy': 'true'
      })
      expect(instance.styles).toEqual({})
    })
    scope.stop()

    const SsrComponent = defineComponent({
      props: {
        image: { type: String, default: 'photo.jpg' },
        alt: { type: String, default: 'Crop preview' },
        disabled: { type: Boolean, default: true }
      },
      setup(props) {
        const design = new ImageCropDesign<
          ImageCropComponents,
          ImageCropExpose,
          ImageCropClasses,
          ImageCropProps
        >(
          'd1.imageCrop',
          props as Readonly<ImageCropProps>,
          {
            components: {
              image: SsrMockImage,
              cropArea: SsrMockCropArea,
              progress: SsrMockProgress
            }
          }
        )

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp({ render: () => h(SsrComponent) }))

    expect(html).toContain('aria-disabled="true"')
    expect(html).toContain('aria-busy="true"')
    expect(html).toContain('class="d1-imageCrop__body"')
    expect(html).toContain('alt="Crop preview"')
    expect(html).toContain('ssr-crop-area')
    expect(html).toContain('ssr-progress')
  })

  it('should render readonly empty state on the server without errors', async () => {
    const SsrComponent = defineComponent({
      setup() {
        const design = new ImageCropDesign<
          ImageCropComponents,
          ImageCropExpose,
          ImageCropClasses,
          ImageCropProps
        >(
          'd1.imageCrop',
          { readonly: true },
          {
            components: {
              image: SsrMockImage,
              cropArea: SsrMockCropArea,
              progress: SsrMockProgress
            }
          }
        )

        return design.render()
      }
    })

    const html = await renderToString(createSSRApp({
      render: () => h(SsrComponent, null, {
        default: () => h('span', { class: 'ssr-slot' }, 'Fallback')
      })
    }))

    expect(html).toContain('class="d1-imageCrop__body"')
    expect(html).toContain('ssr-slot')
    expect(html).not.toContain('ssr-crop-area')
    expect(html).not.toContain('ssr-progress')
    expect(html).not.toContain('aria-busy')
  })
})
