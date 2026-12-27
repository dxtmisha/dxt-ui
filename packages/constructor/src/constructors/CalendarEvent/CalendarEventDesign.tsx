import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled
} from '@dxtmisha/functional'

import { CalendarEvent } from './CalendarEvent'

import type { CalendarEventProps } from './props'
import type {
  CalendarEventClasses,
  CalendarEventComponents,
  CalendarEventEmits,
  CalendarEventExpose,
  CalendarEventSlots
} from './types'

/**
 * CalendarEventDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarEventDesign.
 */
export class CalendarEventDesign<
  COMP extends CalendarEventComponents,
  EXPOSE extends CalendarEventExpose,
  CLASSES extends CalendarEventClasses,
  P extends CalendarEventProps
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    CalendarEventEmits,
    EXPOSE,
    CalendarEventSlots,
    CLASSES,
    P
  > {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: CalendarEvent

  /**
   * Constructor for CalendarEventDesign.
   *
   * Конструктор для CalendarEventDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarEventEmits, P>,
    ItemConstructor: typeof CalendarEvent = CalendarEvent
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
   * Renders the leading color dot indicator when enabled.
   *
   * Рендерит ведущую цветную точку-индикатор при включении.
   * @returns array of dot VNodes / массив VNode точки
   */
  readonly renderDot = (): VNode[] => {
    if (!this.item.isDot()) {
      return []
    }

    return [
      h('span', {
        class: this.classes?.value.dot,
        ...this.item.dotAria
      })
    ]
  }

  /**
   * Renders the formatted event time label when provided.
   *
   * Рендерит отформатированную подпись времени события при наличии.
   * @returns array of time VNodes / массив VNode времени
   */
  readonly renderTime = (): VNode[] => {
    if (!isFilled(this.props.time)) {
      return []
    }

    return [
      h('span', { class: this.classes?.value.time }, this.props.time)
    ]
  }

  /**
   * Renders the event title label or default slot content.
   *
   * Рендерит заголовок события или содержимое слота default.
   * @returns array of label VNodes / массив VNode заголовка
   */
  readonly renderLabel = (): VNode[] => {
    if (this.slots?.default) {
      const slotNodes: VNode[] = []
      this.initSlot('default', slotNodes)
      return slotNodes
    }

    if (!isFilled(this.props.label)) {
      return []
    }

    return [
      h('span', { class: this.classes?.value.label }, this.props.label)
    ]
  }

  /**
   * Initializes exposed properties and methods.
   *
   * Инициализирует открытые свойства и методы.
   * @returns exposed API / экспортируемое API
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * Initializes class names for the component.
   *
   * Инициализирует имена классов для компонента.
   * @returns class map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        icon: this.naming.getSubClass('icon'),
        dot: this.naming.getSubClass('dot'),
        time: this.naming.getSubClass('time'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the component.
   *
   * Инициализирует стили для компонента.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the CalendarEvent element.
   *
   * Рендерит элемент CalendarEvent.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    const children: VNode[] = this.props.card
      ? [
          ...this.item.callInstance('ripple', item => item.render(), []),
          ...this.renderLabel(),
          ...this.renderTime()
        ]
      : [
          ...this.item.callInstance('ripple', item => item.render(), []),
          ...this.item.callInstance('icon', item => item.renderIcon(), []),
          ...this.renderDot(),
          ...this.renderTime(),
          ...this.renderLabel()
        ]

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }
}
