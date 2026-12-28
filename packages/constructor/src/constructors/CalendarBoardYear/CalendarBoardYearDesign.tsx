import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { CalendarDaySlot } from '../Calendar'
import { CalendarBoardYear } from './CalendarBoardYear'

import type { CalendarBoardYearMonthItem } from './basicTypes'
import type { CalendarBoardYearPropsBasic } from './props'
import type {
  CalendarBoardYearClasses,
  CalendarBoardYearComponents,
  CalendarBoardYearEmits,
  CalendarBoardYearExpose,
  CalendarBoardYearSlots
} from './types'

/**
 * CalendarBoardYearDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarBoardYearDesign.
 */
export class CalendarBoardYearDesign<
  COMP extends CalendarBoardYearComponents,
  EXPOSE extends CalendarBoardYearExpose,
  CLASSES extends CalendarBoardYearClasses,
  P extends CalendarBoardYearPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarBoardYearEmits,
    EXPOSE,
    CalendarBoardYearSlots,
    CLASSES,
    P
  > {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: CalendarBoardYear

  /**
   * Constructor for CalendarBoardYearDesign.
   *
   * Конструктор для CalendarBoardYearDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarBoardYearEmits, P>,
    ItemConstructor: typeof CalendarBoardYear = CalendarBoardYear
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
   * Renders event indicator dots inside a mini-month day cell via Calendar's #dayExtra slot.
   *
   * Рендерит точки-индикаторы событий внутри ячейки дня мини-месяца через слот #dayExtra компонента Calendar.
   * @param slotProps calendar day slot payload / данные слота дня календаря
   * @returns array of dot container VNodes / массив VNode контейнера точек
   */
  readonly renderDayDots = (slotProps: CalendarDaySlot): VNode[] => {
    if (slotProps.item.outside) {
      return []
    }

    const events = this.item.getDayEvents(slotProps.item.value)

    if (events.length === 0) {
      return []
    }

    const visibleEvents = events.slice(0, this.item.maxDots)

    return [
      h(
        'span',
        {
          class: this.classes?.value.dots,
          ...this.item.dotsAria
        },
        visibleEvents.map(eventItem => h('span', {
          key: String(eventItem.id),
          class: [
            this.classes?.value.dot,
            slotProps.item.selected ? this.classes?.value.dotSelected : undefined
          ]
        }))
      )
    ]
  }

  /**
   * Renders a single month card with clickable header and embedded Calendar mini-month.
   *
   * Рендерит карточку одного месяца с кликабельным заголовком и встроенным мини-месяцем Calendar.
   * @param monthItem month descriptor / описание месяца
   * @returns month card VNode / VNode карточки месяца
   */
  readonly renderMonthCard = (monthItem: CalendarBoardYearMonthItem): VNode => {
    return h('div', { key: monthItem.key, class: this.classes?.value.month }, [
      h('div', { class: this.classes?.value.monthHeader }, [
        h(
          'button',
          {
            type: 'button',
            class: this.classes?.value.monthTitle,
            onClick: (nativeEvent: MouseEvent) => this.item.onMonthClick(monthItem, nativeEvent)
          },
          monthItem.label
        )
      ]),
      ...this.item.i('calendar').render(
        {
          dayExtra: this.renderDayDots
        },
        {
          key: monthItem.key,
          class: this.classes?.value.calendar,
          viewDate: monthItem.viewDate,
          onSelect: this.item.onCalendarSelect
        }
      )
    ])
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
        grid: this.naming.getSubClass('grid'),
        month: this.naming.getSubClass('month'),
        monthHeader: this.naming.getSubClass('monthHeader'),
        monthTitle: this.naming.getSubClass('monthTitle'),
        calendar: this.naming.getSubClass('calendar'),
        dots: this.naming.getSubClass('dots'),
        dot: this.naming.getSubClass('dot'),
        dotSelected: this.naming.getSubClass('dotSelected')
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
   * Renders the responsive 12-month year grid.
   *
   * Рендерит адаптивную сетку из 12 месяцев года.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    const months = this.item.months.value

    return h(
      'div',
      mergeProps(
        this.item.aria,
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        h(
          'div',
          { class: this.classes?.value.grid },
          months.map(this.renderMonthCard)
        )
      ]
    )
  }
}
