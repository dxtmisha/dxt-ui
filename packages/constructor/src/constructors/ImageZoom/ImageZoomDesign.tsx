import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ImageInclude } from '../Image'
import { ImageZoom } from './ImageZoom'

import {
  type ImageZoomPropsBasic
} from './props'
import {
  type ImageZoomClasses,
  type ImageZoomComponents,
  type ImageZoomEmits,
  type ImageZoomExpose,
  type ImageZoomSlots
} from './types'

/**
 * ImageZoomDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ImageZoomDesign.
 */
export class ImageZoomDesign<
  COMP extends ImageZoomComponents,
  EXPOSE extends ImageZoomExpose,
  CLASSES extends ImageZoomClasses,
  P extends ImageZoomPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ImageZoomEmits,
    EXPOSE,
    ImageZoomSlots,
    CLASSES,
    P
  > {
  /** ImageZoom logic constructor / Логический конструктор ImageZoom */
  protected readonly item: ImageZoom

  /**
   * Constructor for creating a ImageZoomDesign instance.
   *
   * Конструктор для создания экземпляра ImageZoomDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ImageZoomEmits, P>,
    ItemConstructor: typeof ImageZoom = ImageZoom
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
   * Renders the zoom control buttons or the `controls` slot.
   *
   * Рендерит кнопки управления масштабом или слот `controls`.
   * @returns control VNodes / VNode управления
   */
  readonly renderControls = (): VNode[] => {
    if (this.props.showControls === false) {
      return []
    }

    const slot = this.initSlot('controls', undefined, this.item.slotData)

    if (slot) {
      return [
        h('div', { key: 'controls', class: this.classes?.value.controls }, [slot])
      ]
    }

    // There is nothing to zoom without an image or own content
    if (!this.slots?.default && !ImageInclude.is(this.props)) {
      return []
    }

    const navigation = this.item.i('navigation')
    const children = [
      ...this.renderButton('zoomOut', navigation.getZoomOutBinds()),
      ...this.renderButton('zoomReset', navigation.getZoomResetBinds()),
      ...this.renderButton('zoomIn', navigation.getZoomInBinds())
    ]

    if (children.length === 0) {
      return []
    }

    return [
      h('div', { key: 'controls', class: this.classes?.value.controls }, children)
    ]
  }

  /**
   * Renders the visible area with the zoomable content.
   *
   * Рендерит видимую область с масштабируемым содержимым.
   * @returns viewport VNode / VNode области
   */
  readonly renderViewport = (): VNode => {
    const slot = this.initSlot('default', undefined, this.item.slotData)

    return h(
      'div',
      mergeProps(this.item.viewportBinds, { class: this.classes?.value.viewport }),
      [
        h(
          'div',
          { key: 'content', class: this.classes?.value.content },
          slot ? [slot] : this.item.callInstance('image', item => item.render(), [])
        )
      ]
    )
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      getZoom: (): number => this.item.i('state').get(),
      isZoomed: (): boolean => this.item.i('state').isZoomed(),
      setZoom: (zoom: number): void => this.item.i('state').set(zoom),
      zoomIn: (): void => this.item.i('state').zoomIn(),
      zoomOut: (): void => this.item.i('state').zoomOut(),
      reset: (): void => this.item.i('state').reset()
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        viewport: this.naming.getSubClass('viewport'),
        content: this.naming.getSubClass('content'),
        image: this.naming.getSubClass('image'),
        controls: this.naming.getSubClass('controls'),
        zoomOut: this.naming.getSubClass('zoomOut'),
        zoomReset: this.naming.getSubClass('zoomReset'),
        zoomIn: this.naming.getSubClass('zoomIn')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return this.item.styles
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        this.renderViewport(),
        ...this.renderControls()
      ]
    )
  }

  /**
   * Renders one control button.
   *
   * Рендерит одну кнопку управления.
   * @param name button subclass and render key / подкласс и ключ рендеринга кнопки
   * @param binds button bindings / привязки кнопки
   * @returns button VNodes / VNode кнопки
   */
  readonly renderButton = (
    name: 'zoomOut' | 'zoomReset' | 'zoomIn',
    binds: Record<string, unknown>
  ): VNode[] => {
    return this.components?.render(
      'button',
      mergeProps(binds, { class: this.classes?.value[name] }),
      undefined,
      name
    ) ?? []
  }
}
