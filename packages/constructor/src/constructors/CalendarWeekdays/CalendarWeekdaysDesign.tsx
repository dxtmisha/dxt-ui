import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { CalendarWeekdays } from './CalendarWeekdays'

import type { CalendarWeekdayItem } from './basicTypes'
import type { CalendarWeekdaysProps } from './props'
import type {
  CalendarWeekdaysClasses,
  CalendarWeekdaysComponents,
  CalendarWeekdaysEmits,
  CalendarWeekdaysExpose,
  CalendarWeekdaysSlots
} from './types'

/**
 * CalendarWeekdaysDesign renders a standalone localized 7-column weekday header row.
 *
 * CalendarWeekdaysDesign рендерит самостоятельную локализованную 7-колоночную строку заголовков дней недели.
 */
export class CalendarWeekdaysDesign<
  COMP extends CalendarWeekdaysComponents,
  EXPOSE extends CalendarWeekdaysExpose,
  CLASSES extends CalendarWeekdaysClasses,
  P extends CalendarWeekdaysProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarWeekdaysEmits,
    EXPOSE,
    CalendarWeekdaysSlots,
    CLASSES,
    P
  > {
  /** CalendarWeekdays logic orchestrator instance / Экземпляр оркестратора логики CalendarWeekdays */
  protected readonly item: CalendarWeekdays

  /**
   * Constructor for creating a CalendarWeekdaysDesign instance.
   *
   * Конструктор для создания экземпляра CalendarWeekdaysDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarWeekdaysEmits, P>,
    ItemConstructor: typeof CalendarWeekdays = CalendarWeekdays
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
   * Renders the seven columnheader cells.
   *
   * Рендерит семь ячеек columnheader.
   * @returns array of columnheader VNodes / массив VNode заголовков столбцов
   */
  readonly renderItems = (): VNode[] => {
    const items = this.item.i('list').items.value

    return items.map((weekday: CalendarWeekdayItem) => {
      const content = this.slots?.default
        ? this.initSlot('default', undefined, { item: weekday })
        : weekday.label

      return h(
        'div',
        {
          'key': weekday.weekday,
          'class': this.classes?.value.item,
          ...AriaStaticInclude.role('columnheader'),
          ...AriaStaticInclude.label(weekday.fullLabel),
          'data-value': weekday.weekday
        },
        content
      )
    })
  }

  /**
   * Initialization of exposed properties and methods.
   *
   * Инициализация экспортируемых свойств и методов.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      getList: () => this.item.i('list').items.value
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
        item: this.naming.getSubClass('item')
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
   * Renders the root weekday header row element.
   *
   * Рендерит корневой элемент строки заголовков дней недели.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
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
      this.renderItems()
    )
  }
}
