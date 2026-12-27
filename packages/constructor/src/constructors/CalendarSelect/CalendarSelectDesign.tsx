import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { CalendarDateString, CalendarDayEvent, CalendarValue } from '../Calendar'
import type { CalendarSelectPeriodItem, CalendarSelectViewMode } from './basicTypes'
import { CalendarSelect } from './CalendarSelect'

import type { CalendarSelectPropsBasic } from './props'
import type {
  CalendarSelectClasses,
  CalendarSelectComponents,
  CalendarSelectEmits,
  CalendarSelectExpose,
  CalendarSelectSlots
} from './types'

/**
 * CalendarSelectDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarSelectDesign.
 */
export class CalendarSelectDesign<
  COMP extends CalendarSelectComponents,
  EXPOSE extends CalendarSelectExpose,
  CLASSES extends CalendarSelectClasses,
  P extends CalendarSelectPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarSelectEmits,
    EXPOSE,
    CalendarSelectSlots,
    CLASSES,
    P
  > {
  /** CalendarSelect logic orchestrator / Логический оркестратор CalendarSelect */
  protected readonly item: CalendarSelect

  /**
   * Constructor for creating a CalendarSelectDesign instance.
   *
   * Конструктор для создания экземпляра CalendarSelectDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarSelectEmits, P>,
    ItemConstructor: typeof CalendarSelect = CalendarSelect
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
   * Renders the calendar header bar with month/year drill-down switcher and previous/next controls.
   *
   * Рендерит заголовок календаря с переключателем месяца/года и кнопками навигации.
   * @returns header VNode / VNode заголовка
   */
  readonly renderHeader = (): VNode => {
    const view = this.item.i('view')
    const slotContent: VNode[] = []

    if (this.initSlot('header', slotContent, view.getEventPayload())) {
      return h('div', { class: this.classes?.value.header }, slotContent)
    }

    const text = this.item.i('text')
    const viewMode = view.activeViewMode
    const isDays = viewMode === 'days'
    const disabled = Boolean(this.props.disabled)

    const titleButton = this.renderButton({
      'key': 'title',
      'class': this.classes?.value.title,
      'label': view.headerLabel.value,
      'iconTrailing': this.props.iconChevron,
      'iconTurn': !isDays,
      disabled,
      'aria-expanded': isDays ? 'false' : 'true',
      'aria-label': isDays ? text.selectYear : text.calendar,
      'onClick': () => view.toggleViewMode()
    }, 'title')

    const previousButton = this.renderButton({
      'key': 'previous',
      'icon': this.props.iconPrevious,
      'iconDir': true,
      'disabled': disabled || !isDays || !view.canGoPrevious,
      'aria-label': text.previousMonth,
      'onClick': () => view.previousMonth()
    }, 'navigation')

    const nextButton = this.renderButton({
      'key': 'next',
      'icon': this.props.iconNext,
      'iconDir': true,
      'disabled': disabled || !isDays || !view.canGoNext,
      'aria-label': text.nextMonth,
      'onClick': () => view.nextMonth()
    }, 'navigation')

    return h(
      'div',
      { class: this.classes?.value.header },
      [
        titleButton,
        h(
          'div',
          { class: this.classes?.value.controls },
          [previousButton, nextButton]
        )
      ]
    )
  }

  /**
   * Renders the animated body switching between days, months, and years views.
   *
   * Рендерит анимированную область переключения между сетками дней, месяцев и лет.
   * @returns body VNode / VNode тела календаря
   */
  readonly renderBody = (): VNode => {
    const motionAxis = this.item.i('motionAxis')

    return h(
      'div',
      { class: this.classes?.value.body },
      motionAxis.render({
        days: this.renderDaysView,
        months: this.renderMonthsView,
        years: this.renderYearsView
      })
    )
  }

  /**
   * Renders the active month day grid using CalendarInclude.
   *
   * Рендерит сетку дней активного месяца через CalendarInclude.
   * @returns array of rendered Calendar VNodes / массив отрендеренных VNode календаря
   */
  readonly renderDaysView = (): VNode[] => {
    const view = this.item.i('view')
    const calendar = this.item.i('calendar')
    const model = this.item.i('model')

    return calendar.render(
      {
        ...(this.slots?.weekday ? { weekday: this.slots.weekday } : {}),
        ...(this.slots?.day ? { day: this.slots.day } : {}),
        ...(this.slots?.dayExtra ? { dayExtra: this.slots.dayExtra } : {})
      },
      {
        'modelValue': model.get(),
        'viewDate': view.activeViewDate.value,
        'today': this.props.today,
        'firstDayOfWeek': this.props.firstDayOfWeek,
        'weekdayFormat': this.props.weekdayFormat,
        'disabledDates': this.props.disabledDates,
        'showToday': this.props.showToday,
        'showWeekdays': this.props.showWeekdays,
        'showOutsideDays': this.props.showOutsideDays,
        'fixedWeeks': this.props.fixedWeeks,
        'allowOutsideSelection': this.props.allowOutsideSelection,
        'hoveredDate': this.props.hoveredDate,
        'isSkeleton': this.props.isSkeleton,
        'onUpdate:modelValue': (value: CalendarValue) => model.set(value),
        'onSelect': (event: CalendarDayEvent, value: CalendarValue) => this.emits?.('select', event, value),
        'onInput': (event: CalendarDayEvent, value: CalendarValue) => this.emits?.('input', event, value),
        'onChange': (event: CalendarDayEvent, value: CalendarValue) => this.emits?.('change', event, value),
        'onHover': (event: CalendarDayEvent, date: CalendarDateString | undefined) => this.emits?.('hover', event, date),
        'onNavigate': view.onCalendarNavigate
      }
    )
  }

  /**
   * Renders the 12-month selection grid wrapped in ScrollbarInclude.
   *
   * Рендерит сетку выбора 12 месяцев внутри ScrollbarInclude.
   * @returns array of rendered VNodes / массив отрендеренных VNode
   */
  readonly renderMonthsView = (): VNode[] => {
    const view = this.item.i('view')
    const text = this.item.i('text')
    const items = this.item.i('period').months.value

    return this.renderPeriodView(
      items,
      text.selectMonth,
      (month: number) => view.selectMonth(month)
    )
  }

  /**
   * Renders the scrollable year selection grid wrapped in ScrollbarInclude.
   *
   * Рендерит прокручиваемую сетку выбора года внутри ScrollbarInclude.
   * @returns array of rendered VNodes / массив отрендеренных VNode
   */
  readonly renderYearsView = (): VNode[] => {
    const view = this.item.i('view')
    const text = this.item.i('text')
    const items = this.item.i('period').years.value

    return this.renderPeriodView(
      items,
      text.selectYear,
      (year: number) => view.selectYear(year)
    )
  }

  /**
   * Renders a reusable month or year selection grid inside ScrollbarInclude.
   *
   * Рендерит переиспользуемую сетку выбора месяцев или лет внутри ScrollbarInclude.
   * @param items period option list / список опций периода
   * @param label accessible grid label / доступная подпись сетки
   * @param onSelect selection handler / обработчик выбора
   * @returns array of rendered VNodes / массив отрендеренных VNode
   */
  renderPeriodView(
    items: readonly CalendarSelectPeriodItem[],
    label: string | undefined,
    onSelect: (value: number) => void
  ): VNode[] {
    const scrollbar = this.item.i('scrollbar')
    const disabled = Boolean(this.props.disabled)

    return scrollbar.render(
      () => [
        h(
          'div',
          {
            class: this.classes?.value.periodGrid,
            ...AriaStaticInclude.role('grid'),
            ...AriaStaticInclude.label(label)
          },
          items.map(entry => this.renderButton(
            {
              'key': entry.value,
              'class': this.classes?.value.periodItem,
              'label': entry.label,
              'selected': entry.selected,
              'disabled': disabled || entry.disabled,
              'aria-label': entry.ariaLabel,
              'aria-pressed': entry.selected ? 'true' : 'false',
              'data-current': entry.current ? 'true' : undefined,
              'onClick': () => onSelect(entry.value)
            },
            entry.selected ? 'periodSelected' : 'period'
          ))
        )
      ],
      {
        class: this.classes?.value.period
      }
    )
  }

  /**
   * Renders a connected Button sub-component or a native button fallback.
   *
   * Рендерит подключённый субкомпонент Button или нативную кнопку по умолчанию.
   * @param attrs button attributes / атрибуты кнопки
   * @param index optional compMod group key / необязательный ключ группы compMod
   * @returns button VNode / VNode кнопки
   */
  renderButton(
    attrs: Record<string, unknown>,
    index?: string
  ): VNode {
    const merged = mergeProps(
      (this.props.buttonAttrs ?? {}) as Record<string, unknown>,
      attrs
    )
    const rendered = this.components?.renderOne('button', merged, undefined, index)

    if (rendered) {
      return rendered
    }

    return h(
      'button',
      mergeProps(merged, { type: 'button' }),
      merged.label !== undefined ? String(merged.label) : undefined
    )
  }

  /**
   * Initializes exposed properties and methods.
   *
   * Инициализирует открытые свойства и методы.
   * @returns exposed API / экспортируемое API
   */
  protected initExpose(): EXPOSE {
    return {
      getValue: () => this.item.i('model').get(),
      setValue: (value?: CalendarValue) => this.item.setValue(value),
      clear: () => this.item.clear(),
      getViewDate: () => this.item.i('view').activeViewDate.value,
      setViewDate: (date: CalendarDateString) => this.item.i('view').setViewDate(date),
      getViewMode: () => this.item.i('view').activeViewMode,
      setViewMode: (mode: CalendarSelectViewMode) => this.item.i('view').setViewMode(mode),
      previousMonth: () => this.item.i('view').previousMonth(),
      nextMonth: () => this.item.i('view').nextMonth(),
      goToToday: () => this.item.i('view').goToToday()
    } as EXPOSE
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
        header: this.naming.getSubClass('header'),
        title: this.naming.getSubClass('title'),
        controls: this.naming.getSubClass('controls'),
        body: this.naming.getSubClass('body'),
        period: this.naming.getSubClass('period'),
        periodGrid: this.naming.getSubClass('periodGrid'),
        periodItem: this.naming.getSubClass('periodItem')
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
   * Renders the CalendarSelect container with header and animated body.
   *
   * Рендерит контейнер CalendarSelect с заголовком и анимированным телом.
   * @returns root VNode / корневой VNode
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
        this.renderHeader(),
        this.renderBody()
      ]
    )
  }
}
