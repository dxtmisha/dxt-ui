import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { CardMedia } from './CardMedia'

import {
  type CardMediaPropsBasic
} from './props'
import {
  type CardMediaClasses,
  type CardMediaComponents,
  type CardMediaEmits,
  type CardMediaExpose,
  type CardMediaSlots
} from './types'

/**
 * CardMediaDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CardMediaDesign.
 */
export class CardMediaDesign<
  COMP extends CardMediaComponents,
  EXPOSE extends CardMediaExpose,
  CLASSES extends CardMediaClasses,
  P extends CardMediaPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CardMediaEmits,
    EXPOSE,
    CardMediaSlots,
    CLASSES,
    P
  > {
  /** CardMedia logic constructor / Логический конструктор CardMedia */
  protected readonly item: CardMedia

  /**
   * Constructor for creating a CardMediaDesign instance.
   *
   * Конструктор для создания экземпляра CardMediaDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CardMediaEmits, P>,
    ItemConstructor: typeof CardMedia = CardMedia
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
   * Renders the main media: slot, carousel or image.
   *
   * Рендерит основное медиа: слот, карусель или изображение.
   * @returns array of nodes / массив узлов
   */
  readonly renderBody = (): VNode[] => {
    if (this.slots?.default) {
      return this.renderPart('body', () => [this.slots?.default?.(this.item.slotData)])
    }

    return this.renderPart('body', () => {
      const carousel = this.item.callInstanceArray('carousel', item => item.render())

      return carousel.length > 0
        ? carousel
        : this.item.callInstanceArray('image', item => item.render())
    })
  }

  /**
   * Wraps content into a sub-element when it is not empty.
   *
   * Оборачивает содержимое в подэлемент, если оно не пустое.
   * @param name sub-element name / имя подэлемента
   * @param content content / содержимое
   * @param inert makes the content inert / делает содержимое неактивным (`inert`)
   * @returns array of nodes / массив узлов
   */
  readonly renderPart = (
    name: 'body' | 'badges' | 'actions' | 'bottomActions' | 'overlay',
    content: () => VNodeArrayChildren,
    inert?: boolean
  ): VNode[] => {
    const children = content()

    if (SlotStaticInclude.hasContent(children)) {
      return [h('div', { ...this.getKeyClass(name), inert: inert || undefined }, children)]
    }

    return []
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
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
        body: this.naming.getSubClass('body'),
        badges: this.naming.getSubClass('badges'),
        actions: this.naming.getSubClass('actions'),
        bottomActions: this.naming.getSubClass('bottomActions'),
        overlay: this.naming.getSubClass('overlay'),
        bottom: this.naming.getSubClass('bottom')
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
    return {}
  }

  /**
   * Renders the overlay and the bottom buttons. Together they are stacked, so the buttons do not cover the overlay.
   *
   * Рендерит наложение и нижние кнопки. Вместе они идут друг над другом, чтобы кнопки не накрывали наложение.
   * @returns array of nodes / массив узлов
   */
  protected renderBottom(): VNode[] {
    const data = this.item.slotData
    const overlay = this.renderPart('overlay', () => this.slots?.overlay ? [this.slots.overlay(data)] : [])
    const actions = this.renderPart(
      'bottomActions',
      () => this.slots?.bottomActions ? [this.slots.bottomActions(data)] : [],
      this.props.actionsInert
    )

    if (overlay.length > 0 && actions.length > 0) {
      return [h('div', this.getKeyClass('bottom'), [...actions, ...overlay])]
    }

    return [...overlay, ...actions]
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const data = this.item.slotData

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderBody(),
        ...this.renderPart('badges', () => this.slots?.badges
          ? [this.slots.badges(data)]
          : this.item.i('badges').render()),
        // The embedded Actions already has the class of this sub-element
        ...this.slots?.actions
          ? this.renderPart('actions', () => [this.slots?.actions?.(data)], this.props.actionsInert)
          : this.item.callInstanceArray('actions', item => item.render()),
        ...this.renderBottom()
      ]
    )
  }
}
