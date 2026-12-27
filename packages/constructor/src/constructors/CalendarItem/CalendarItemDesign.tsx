import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { CalendarItem } from './CalendarItem'

import type { CalendarItemProps } from './props'
import type {
  CalendarItemClasses,
  CalendarItemComponents,
  CalendarItemEmits,
  CalendarItemExpose,
  CalendarItemSlots
} from './types'

/**
 * CalendarItemDesign renders a standalone calendar day cell with Ripple and Skeleton integration.
 *
 * CalendarItemDesign рендерит самостоятельную ячейку дня календаря с интеграцией Ripple и Skeleton.
 */
export class CalendarItemDesign<
  COMP extends CalendarItemComponents,
  EXPOSE extends CalendarItemExpose,
  CLASSES extends CalendarItemClasses,
  P extends CalendarItemProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarItemEmits,
    EXPOSE,
    CalendarItemSlots,
    CLASSES,
    P
  > {
  /** CalendarItem logic orchestrator instance / Экземпляр оркестратора логики CalendarItem */
  protected readonly item: CalendarItem

  /**
   * Constructor for creating a CalendarItemDesign instance.
   *
   * Конструктор для создания экземпляра CalendarItemDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarItemEmits, P>,
    ItemConstructor: typeof CalendarItem = CalendarItem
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
   * Renders the inner interactive day button with optional Ripple wave and custom default slot.
   *
   * Рендерит внутреннюю интерактивную кнопку дня с опциональной волной Ripple и пользовательским слотом default.
   * @returns array containing the day button VNode / массив с VNode кнопки дня
   */
  readonly renderDay = (): VNode[] => {
    const slotProps = this.item.slotProps
    const content = this.slots?.default
      ? this.initSlot('default', undefined, slotProps)
      : h('span', this.getKeyClass('dayLabel'), this.props.label)

    return [
      h(
        'button',
        mergeProps(
          this.item.buttonBinds,
          { class: [this.classes?.value.day, this.item.dayClasses] }
        ),
        [
          ...this.item.callInstance('ripple', ripple => ripple.render(), []),
          content
        ]
      )
    ]
  }

  /**
   * Renders optional extra slot content inside the gridcell outside the button element.
   *
   * Рендерит необязательный дополнительный слот внутри ячейки gridcell вне элемента кнопки.
   * @returns array containing extra container VNode or empty array / массив с VNode дополнительного контейнера или пустой массив
   */
  readonly renderExtra = (): VNode[] => {
    if (!this.slots?.extra) {
      return []
    }

    return [
      h(
        'span',
        this.getKeyClass('extra'),
        this.initSlot('extra', undefined, this.item.slotProps)
      )
    ]
  }

  /**
   * Initialization of exposed properties and methods.
   *
   * Инициализация экспортируемых свойств и методов.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      focus: this.item.focus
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
        day: this.naming.getSubClass('day'),
        dayLabel: this.naming.getSubClass('dayLabel'),
        extra: this.naming.getSubClass('extra')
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
   * Renders the root calendar gridcell element.
   *
   * Рендерит корневой элемент ячейки gridcell календаря.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const children: VNode[] = this.props.hidden
      ? []
      : [
          ...this.renderDay(),
          ...this.renderExtra()
        ]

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
      children
    )
  }
}
