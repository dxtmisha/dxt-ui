// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createApp, nextTick, reactive, type VNode } from 'vue'
import { defineComponent } from 'vue'
import { ImageCropDesign } from '../ImageCropDesign'
import type { ImageCropProps } from '../props'
import type { ImageCropClasses, ImageCropComponents, ImageCropExpose } from '../types'

/**
 * Exposes the virtual tree and class/expose hooks for isolated rendering tests.
 *
 * Открывает виртуальное дерево и хуки классов/экспозиции для изолированной проверки рендеринга.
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

  /**
   * Exposes initialized class map for verification.
   *
   * Возвращает инициализированную карту классов для проверки.
   * @returns classes map / карта классов
   */
  getClasses(): Partial<ImageCropClasses> {
    return this.initClasses()
  }

  /**
   * Exposes initialized public API object for verification.
   *
   * Возвращает инициализированный объект публичного API для проверки.
   * @returns expose object / объект экспозиции
   */
  getExpose(): ImageCropExpose {
    return this.initExpose()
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
   * @returns initialized design and mount container / инициализированный дизайн и контейнер монтирования
   */
  function mountDesign(props: ImageCropProps): { design: ImageCropDesignFixture, container: HTMLDivElement } {
    let design!: ImageCropDesignFixture
    const container = document.createElement('div')
    const app = createApp({
      setup() {
        design = new ImageCropDesignFixture('test.imageCrop', props, {
          components: { image, cropArea, progress },
          classes: computed(() => ({ main: 'token-crop' }))
        })
        return design.render()
      }
    })

    app.mount(container)
    cleanups.push(() => app.unmount())
    return { design, container }
  }

  it('should place the image, overlay and loading indicator in the crop body and bind root ref', () => {
    const { design, container } = mountDesign({ image: '/photo.png', alt: 'Portrait', disabled: true })
    const root = design.getRoot()

    expect(root.type).toBe('div')
    expect(root.props?.class).toContain('token-crop')
    expect(root.props?.['aria-disabled']).toBe('true')
    expect(root.props?.['aria-busy']).toBe('true')
    expect(design.expose().elementHtml?.value).toBe(container.firstElementChild)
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

  it('should initialize expected BEM subclasses and empty custom expose map', () => {
    const { design } = mountDesign({})

    expect(design.getClasses()).toEqual({
      main: {},
      body: 'test-imageCrop__body',
      image: 'test-imageCrop__image',
      cropArea: 'test-imageCrop__cropArea',
      loading: 'test-imageCrop__loading'
    })
    expect(design.getExpose()).toEqual({})
  })

  it('should render the overlay only while editing an empty crop', async () => {
    const props = reactive<ImageCropProps>({ readonly: true })
    const { design } = mountDesign(props)

    expect(design.getRoot().children).toMatchObject([{ children: [] }])
    props.readonly = false
    await nextTick()
    expect(design.getRoot().children).toMatchObject([{ children: [{ type: cropArea }] }])
    props.readonly = true
    await nextTick()
    expect(design.getRoot().children).toMatchObject([{ children: [] }])
  })
})
