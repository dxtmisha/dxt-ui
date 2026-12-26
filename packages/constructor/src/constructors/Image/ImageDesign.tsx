import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Image } from './Image'

import {
  type ImageEventItem,
  type ImageTypeItem,
  ImageTypeValue
} from './basicTypes'
import {
  type ImageClasses,
  type ImageComponents,
  type ImageEmits,
  type ImageExpose,
  type ImageSlots
} from './types'
import type { ImagePropsBasic } from './props'

/**
 * Assembles image, icon and PDF markup from the Image logic constructor.
 * Exposes the image API and connects reactive bindings to the rendered elements.
 *
 * Собирает разметку изображений, иконок и PDF на основе логического конструктора Image.
 * Предоставляет API изображения и связывает реактивные привязки с элементами разметки.
 */
export class ImageDesign<
  COMP extends ImageComponents,
  EXPOSE extends ImageExpose,
  CLASSES extends ImageClasses,
  P extends ImagePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ImageEmits,
    EXPOSE,
    ImageSlots,
    CLASSES,
    P
  > {
  /** Image logic constructor / Логический конструктор изображения */
  protected readonly item: Image

  /**
   * Creates the image logic and initializes rendering and the exposed API.
   *
   * Создаёт логику изображения и инициализирует рендеринг и публичный API.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor image item class / класс элемента изображения
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ImageEmits, P>,
    ItemConstructor: typeof Image = Image
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Shared image element bindings.
   *
   * Общие привязки элемента изображения.
   * @returns image bindings / привязки изображения
   */
  get propsImage(): ConstrBind {
    return mergeProps(
      this.getAttrs(),
      {
        ref: this.element,
        key: 'image',
        class: this.classes?.value.main
      }
    )
  }

  /**
   * Root image bindings with styles and accessibility.
   *
   * Корневые привязки изображения со стилями и доступностью.
   * @returns root element bindings / привязки корневого элемента
   */
  get propsMain(): ConstrBind {
    return mergeProps(
      this.propsImage,
      this.item.binds,
      {
        style: this.styles?.value
      }
    )
  }

  /**
   * Rendering the img tag.
   *
   * Рендеринг тега img.
   * @returns rendered img VNode / отрендеренный VNode img
   */
  readonly renderImg = (): VNode => {
    return h('span', this.propsImage, this.renderImgItem())
  }

  /**
   * Rendering the img item.
   *
   * Рендеринг элемента img.
   * @returns rendered img item VNode / отрендеренный VNode элемента img
   */
  readonly renderImgItem = (): VNode => {
    return h('img', mergeProps(
      { ...this.item.i('img').binds.value },
      this.item.responsiveBinds ?? {},
      {
        onError: (event: Event) => {
          this.emits?.('error', event)
        }
      }
    ))
  }

  /**
   * Rendering the picture tag.
   *
   * Рендеринг тега picture.
   * @returns rendered picture VNode / отрендеренный VNode picture
   */
  readonly renderPicture = (): VNode => {
    const list = this.item.i('img').picture.value
    const children: VNode[] = []

    if (list) {
      list.forEach(
        item => children.push(h('source', item))
      )
    }

    children.push(this.renderImgItem())

    return h('picture', this.propsImage, children)
  }

  /**
   * Rendering the value for the component.
   *
   * Рендеринг значения для компонента.
   * @returns rendered value / отрендеренное значение
   */
  readonly renderValue = (): string | VNode | undefined => {
    const type = this.item.i('type').get()

    if (type === ImageTypeValue.pdf) {
      return h(
        'object',
        this.item.valueBinds
      )
    }

    if (type === ImageTypeValue.flag) {
      return this.renderFlag()
    }

    if (type === ImageTypeValue.flagCompressed) {
      return h(
        'span',
        { class: `ui-sys-flags ui-sys-flags--${this.item.i('text').get()}` }
      )
    }

    return this.item.callInstance('text', item => item.get())
  }

  /**
   * Rendering the flag stretched to the container.
   * A CSS background keeps the aspect ratio of SVG images, `preserveAspectRatio` of the nested image overrides it.
   *
   * Рендеринг флага, растянутого по контейнеру.
   * CSS-фон сохраняет пропорции SVG-изображений, `preserveAspectRatio` вложенного изображения это отменяет.
   * @returns rendered flag VNode or undefined while the source is loading /
   * отрендеренный VNode флага либо undefined, пока источник загружается
   */
  readonly renderFlag = (): VNode | undefined => {
    const href = this.item.i('background').imageSrc

    if (!href) {
      return undefined
    }

    return h(
      'svg',
      { width: '100%', height: '100%' },
      h('image', { href, width: '100%', height: '100%', preserveAspectRatio: 'none' })
    )
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns image classes / классы изображения
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Exposes the current image type and loaded data.
   *
   * Предоставляет текущий тип изображения и загруженные данные.
   * @returns public image API / публичный API изображения
   */
  protected initExpose(): EXPOSE {
    return {
      getType: (): ImageTypeItem => this.item.i('type').get(),
      getData: (): ImageEventItem => this.item.data
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered image root / отрендеренный корневой элемент изображения
   */
  protected initRender(): VNode {
    const img = this.item.callInstance('img', item => item)

    if (img) {
      if (img.isPicture()) {
        return this.renderPicture()
      }

      if (img.is()) {
        return this.renderImg()
      }
    }

    return h(
      'span',
      this.propsMain,
      this.renderValue()
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns image styles / стили изображения
   */
  protected initStyles(): ConstrStyles {
    return this.item.styles
  }
}
