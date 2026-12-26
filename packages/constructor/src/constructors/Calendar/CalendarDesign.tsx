import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { CalendarItemSlots } from '../CalendarItem'

import { Calendar } from './Calendar'

import type {
  CalendarDayItem,
  CalendarWeekRow
} from './basicTypes'
import type { CalendarProps } from './props'
import type {
  CalendarClasses,
  CalendarComponents,
  CalendarEmits,
  CalendarExpose,
  CalendarSlots
} from './types'

/**
 * CalendarDesign composes CalendarWeekdays and CalendarItem sub-components into a WAI-ARIA calendar grid.
 *
 * CalendarDesign собирает субкомпоненты CalendarWeekdays и CalendarItem в сетку календаря WAI-ARIA.
 */
export class CalendarDesign<
  COMP extends CalendarComponents,
  EXPOSE extends CalendarExpose,
  CLASSES extends CalendarClasses,
  P extends CalendarProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarEmits,
    EXPOSE,
    CalendarSlots,
    CLASSES,
    P
  > {
  /** Calendar logic orchestrator instance / Экземпляр оркестратора логики Calendar */
  protected readonly item: Calendar

  /**
   * Constructor for creating a CalendarDesign instance.
   *
   * Конструктор для создания экземпляра CalendarDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarEmits, P>,
    ItemConstructor: typeof Calendar = Calendar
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
   * Renders the calendar grid body containing week rows.
   *
   * Рендерит тело сетки календаря со строками недель.
   * @returns array containing body VNode or empty array / массив с VNode тела или пустой массив
   */
  readonly renderBody = (): VNode[] => {
    if (this.props.showDays === false) {
      return []
    }

    const weeks = this.item.i('grid').weeks.value

    return [
      h(
        'div',
        {
          ...this.getKeyClass('body'),
          ...AriaStaticInclude.role('rowgroup'),
          onKeydown: this.item.onKeydown,
          onMouseleave: this.item.onBodyMouseleave
        },
        weeks.map(this.renderWeek)
      )
    ]
  }

  /**
   * Renders a single day cell through the CalendarItem sub-component.
   *
   * Рендерит отдельную ячейку дня через субкомпонент CalendarItem.
   * @param day day metadata item / метаданные дня
   * @returns array of CalendarItem VNodes / массив VNode компонента CalendarItem
   */
  readonly renderDay = (day: CalendarDayItem): VNode[] => {
    const dayView = this.item.getDayView(day)
    const daySlots: CalendarItemSlots | undefined = (this.slots?.day || this.slots?.dayExtra)
      ? {
          ...(this.slots.day
            ? { default: () => this.initSlot('day', undefined, { item: dayView }) }
            : {}),
          ...(this.slots.dayExtra
            ? { extra: () => this.initSlot('dayExtra', undefined, { item: dayView }) }
            : {})
        }
      : undefined

    return this.item.callInstance(
      'calendarItem',
      calendarItem => calendarItem.renderItem(
        dayView,
        this.item.getItemBinds(dayView),
        daySlots
      ),
      []
    )
  }

  /**
   * Renders a single week row inside the calendar grid body.
   *
   * Рендерит одну строку недели внутри тела сетки календаря.
   * @param week week row metadata / метаданные строки недели
   * @returns week row VNode / VNode строки недели
   */
  readonly renderWeek = (week: CalendarWeekRow): VNode => {
    return h(
      'div',
      {
        key: week.key,
        class: this.classes?.value.week,
        ...AriaStaticInclude.role('row')
      },
      week.days.flatMap(this.renderDay)
    )
  }

  /**
   * Renders the weekday header row through the CalendarWeekdays sub-component.
   *
   * Рендерит строку заголовков дней недели через субкомпонент CalendarWeekdays.
   * @returns array containing CalendarWeekdays VNodes / массив VNode компонента CalendarWeekdays
   */
  readonly renderWeekdays = (): VNode[] => {
    if (this.props.showWeekdays === false) {
      return []
    }

    const weekdaySlot = this.slots?.weekday
    const slots = weekdaySlot
      ? { default: weekdaySlot }
      : undefined

    return this.item.callInstance(
      'calendarWeekdays',
      calendarWeekdays => calendarWeekdays.render(slots),
      []
    )
  }

  /**
   * Initialization of exposed properties and methods.
   *
   * Инициализация экспортируемых свойств и методов.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      getValue: () => this.item.i('selection').get(),
      setValue: (value?: CalendarProps['value']) => this.item.i('selection').set(value),
      clear: () => this.item.i('selection').clear(),
      selectDate: (date: string) => this.item.i('event').selectDate(date),
      setHoveredDate: (date?: string) => {
        this.item.callInstance('hover', hoverItem => hoverItem.set(date))
      },
      focusDate: (date?: string) => this.item.i('control').focusDate(date)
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
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        weekdays: this.naming.getSubClass('weekdays'),
        body: this.naming.getSubClass('body'),
        week: this.naming.getSubClass('week'),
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
   * Renders the root calendar grid element.
   *
   * Рендерит корневой элемент сетки календаря.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const attrs = this.getAttrs()
    const binds = attrs?.['aria-label'] !== undefined
      ? { ...this.item.binds, 'aria-label': attrs['aria-label'] }
      : this.item.binds

    return h(
      'div',
      mergeProps(
        attrs,
        binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderWeekdays(),
        ...this.renderBody()
      ]
    )
  }
}
