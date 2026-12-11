// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, defineComponent, nextTick, reactive, type VNode } from 'vue'
import { ImageCropDesign } from '../ImageCropDesign'
import type { ImageCropProps } from '../props'
import type { ImageCropClasses, ImageCropComponents, ImageCropExpose } from '../types'

/**
 * Exposes the virtual tree for isolated rendering tests.
 *
 * Открывает виртуальное дерево для изолированной проверки рендеринга.
 */
class ImageCropDesignFixture extends ImageCropDesign<
  ImageCropComponents,
  ImageCropExpose,
  ImageCropClasses,
  ImageCropProps
> {
  /**
   * Renders the root without mounting its child components.
   *
   * Создаёт корневой узел без монтирования дочерних компонентов.
   * @returns current root / текущий корневой узел
   */
  getRoot(): VNode {
    return this.initRender()
  }
}

describe('ImageCropDesign', () => {
  const image = defineComponent(() => () => null)
  const cropArea = defineComponent(() => () => null)
  const progress = defineComponent(() => () => null)
  const cleanups: Array<() => void> = []

  afterEach(() => {
    cleanups.splice(0).forEach(unmount => unmount())
  })

  /**
   * Creates a design in a mounted Vue scope with isolated children.
   *
   * Создаёт дизайн в смонтированной области Vue с изолированными дочерними компонентами.
   * @param props crop properties / свойства области кадрирования
   * @returns initialized design / инициализированный дизайн
   */
  function mountDesign(props: ImageCropProps): ImageCropDesignFixture {
    let design!: ImageCropDesignFixture
    const app = createApp({
      setup() {
        design = new ImageCropDesignFixture('test.imageCrop', props, {
          components: { image, cropArea, progress },
          classes: computed(() => ({ main: 'token-crop' }))
        })
        design.render()
        return () => null
      }
    })

    app.mount(document.createElement('div'))
    cleanups.push(() => app.unmount())
    return design
  }

  it('should place the image, overlay and loading indicator in the crop body', () => {
    const design = mountDesign({ image: '/photo.png', alt: 'Portrait', disabled: true })
    const root = design.getRoot()

    expect(root.type).toBe('div')
    expect(root.props?.class).toContain('token-crop')
    expect(root.props?.['aria-disabled']).toBe('true')
    expect(root.children).toMatchObject([{
      type: 'div',
      props: { class: 'test-imageCrop__body' },
      children: [
        { type: image, props: { alt: 'Portrait', tagImg: true, size: 'contain' } },
        { type: cropArea, props: { disabled: true } },
        { type: progress, props: { circular: true, visible: true } }
      ]
    }])
  })

  it('should render the overlay only while editing an empty crop', async () => {
    const props = reactive<ImageCropProps>({ readonly: true })
    const design = mountDesign(props)

    expect(design.getRoot().children).toMatchObject([{ children: [] }])
    props.readonly = false
    await nextTick()
    expect(design.getRoot().children).toMatchObject([{ children: [{ type: cropArea }] }])
    props.readonly = true
    await nextTick()
    expect(design.getRoot().children).toMatchObject([{ children: [] }])
  })
})
