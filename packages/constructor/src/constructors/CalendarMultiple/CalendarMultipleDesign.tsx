import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { CalendarDateString, CalendarDayEvent, CalendarValue } from '../Calendar'
import type { CalendarMultipleMonthItem } from './basicTypes'
import { CalendarMultiple } from './CalendarMultiple'

import type { CalendarMultiplePropsBasic } from './props'
import type {
  CalendarMultipleClasses,
  CalendarMultipleComponents,
  CalendarMultipleEmits,
  CalendarMultipleExpose,
  CalendarMultipleSlots
} from './types'

/**
 * CalendarMultipleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarMultipleDesign.
 */
export class CalendarMultipleDesign<
  COMP extends CalendarMultipleComponents,
  EXPOSE extends CalendarMultipleExpose,
  CLASSES extends CalendarMultipleClasses,
  P extends CalendarMultiplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarMultipleEmits,
    EXPOSE,
    CalendarMultipleSlots,
    CLASSES,
    P
  > {
  /** CalendarMultiple logic orchestrator / Логический оркестратор CalendarMultiple */
  protected readonly item: CalendarMultiple

  /**
   * Constructor for CalendarMultipleDesign.
   *
   * Конструктор для CalendarMultipleDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarMultipleEmits, P>,
    ItemConstructor: typeof CalendarMultiple = CalendarMultiple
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
   * Renders the desktop header bar with previous/next controls and visible month titles.
   *
   * Рендерит десктопную шапку с кнопками навигации и заголовками отображаемых месяцев.
   * @returns header VNode / VNode шапки
   */
  readonly renderDesktopHeader = (): VNode => {
    const months = this.item.i('months')
    const text = this.item.i('text')
    const disabled = Boolean(this.props.disabled)

    const previousButton = this.renderButton({
      'key': 'previous',
      'icon': this.props.iconPrevious,
      'iconDir': true,
      'disabled': disabled || !months.canGoPrevious,
      'aria-label': text.previousMonth,
      'onClick': () => months.previousMonth()
    }, 'navigation')

    const nextButton = this.renderButton({
      'key': 'next',
      'icon': this.props.iconNext,
      'iconDir': true,
      'disabled': disabled || !months.canGoNext,
      'aria-label': text.nextMonth,
      'onClick': () => months.nextMonth()
    }, 'navigation')

    return h(
      'div',
      { class: this.classes?.value.header },
      [
        h('div', { class: this.classes?.value.controls }, [previousButton]),
        h(
          'div',
          { class: this.classes?.value.months },
          months.desktopMonths.value.map(entry => this.renderMonthTitle(entry))
        ),
        h('div', { class: this.classes?.value.controls }, [nextButton])
      ]
    )
  }

  /**
   * Renders the desktop side-by-side months container wrapped in MotionAxisInclude.
   *
   * Рендерит десктопный контейнер соседних месяцев внутри MotionAxisInclude.
   * @returns body VNode / VNode тела календаря
   */
  readonly renderDesktopBody = (): VNode => {
    const months = this.item.i('months')
    const baseKey = months.baseViewDate.value

    return h(
      'div',
      { class: this.classes?.value.body },
      this.item.i('motionAxis').render({
        [baseKey]: () => h(
          'div',
          { class: this.classes?.value.months },
          months.desktopMonths.value.map(entry => this.renderMonthPanel(entry, false))
        )
      })
    )
  }

  /**
   * Renders the mobile sticky weekdays header and infinite vertical MotionScroll month stream.
   *
   * Рендерит мобильную закреплённую строку дней недели и бесконечную вертикальную ленту месяцев MotionScroll.
   * @returns array of rendered VNodes / массив отрендеренных VNode
   */
  readonly renderMobile = (): VNode[] => {
    const months = this.item.i('months')
    const nodes: VNode[] = []

    if (this.props.showWeekdays !== false) {
      nodes.push(
        ...this.item.i('weekdays').render(
          this.slots?.weekday ? { default: this.slots.weekday } : undefined,
          { class: this.classes?.value.weekdays }
        )
      )
    }

    nodes.push(
      ...this.item.i('motionScroll').render(
        {
          default: () => months.mobileMonths.value.map(entry => this.renderMonthPanel(entry, true))
        },
        {
          'class': this.classes?.value.scroll,
          'onUpdate:page': months.onPageChange
        }
      )
    )

    return nodes
  }

  /**
   * Renders a single month panel with optional heading and embedded CalendarInclude.
   *
   * Рендерит одну панель месяца с необязательным заголовком и встроенным CalendarInclude.
   * @param entry month descriptor / описание месяца
   * @param isMobile whether rendering inside the mobile scroll stream / флаг рендеринга внутри мобильной ленты
   * @returns month panel VNode / VNode панели месяца
   */
  renderMonthPanel(entry: CalendarMultipleMonthItem, isMobile: boolean): VNode {
    const model = this.item.i('model')
    const months = this.item.i('months')
    const calendarNodes = this.item.i('calendar').render(
      {
        ...(this.slots?.weekday ? { weekday: this.slots.weekday } : {}),
        ...(this.slots?.day ? { day: this.slots.day } : {}),
        ...(this.slots?.dayExtra ? { dayExtra: this.slots.dayExtra } : {})
      },
      {
        'modelValue': model.get(),
        'viewDate': entry.viewDate,
        'today': this.props.today,
        'firstDayOfWeek': this.props.firstDayOfWeek,
        'weekdayFormat': this.props.weekdayFormat,
        'disabledDates': this.props.disabledDates,
        'showToday': this.props.showToday,
        'showWeekdays': isMobile ? false : this.props.showWeekdays,
        'showOutsideDays': isMobile ? false : this.props.showOutsideDays,
        'fixedWeeks': this.props.fixedWeeks,
        'allowOutsideSelection': this.props.allowOutsideSelection,
        'hoveredDate': this.item.hoveredDate.value,
        'isSkeleton': this.props.isSkeleton,
        'onUpdate:modelValue': (value: CalendarValue) => model.set(value),
        'onSelect': (event: CalendarDayEvent, value: CalendarValue) => this.emits?.('select', event, value),
        'onInput': (event: CalendarDayEvent, value: CalendarValue) => this.emits?.('input', event, value),
        'onChange': (event: CalendarDayEvent, value: CalendarValue) => this.emits?.('change', event, value),
        'onHover': (event: CalendarDayEvent, date: CalendarDateString | undefined) => {
          this.item.hoveredDate.value = date
          this.emits?.('hover', event, date)
        },
        'onNavigate': months.onCalendarNavigate
      }
    )

    return h(
      'div',
      {
        'key': entry.key,
        'class': this.classes?.value.month,
        'data-motion-scroll-page': isMobile ? entry.pageIndex : undefined
      },
      [
        ...(isMobile ? [this.renderMonthTitle(entry)] : []),
        ...calendarNodes
      ]
    )
  }

  /**
   * Renders a month title heading or custom monthTitle slot.
   *
   * Рендерит заголовок месяца или пользовательский слот monthTitle.
   * @param entry month descriptor / описание месяца
   * @returns month title VNode / VNode заголовка месяца
   */
  renderMonthTitle(entry: CalendarMultipleMonthItem): VNode {
    const slotContent: VNode[] = []

    if (this.initSlot('monthTitle', slotContent, entry)) {
      return h('div', { key: entry.key, class: this.classes?.value.monthTitle }, slotContent)
    }

    return h('div', { key: entry.key, class: this.classes?.value.monthTitle }, entry.label)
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
      getViewDate: () => this.item.i('months').baseViewDate.value,
      setViewDate: (date: CalendarDateString) => this.item.i('months').setViewDate(date),
      previousMonth: () => this.item.i('months').previousMonth(),
      nextMonth: () => this.item.i('months').nextMonth(),
      getResolvedLayout: () => this.item.i('layout').resolvedLayout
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
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        header: this.naming.getSubClass('header'),
        controls: this.naming.getSubClass('controls'),
        months: this.naming.getSubClass('months'),
        month: this.naming.getSubClass('month'),
        monthTitle: this.naming.getSubClass('monthTitle'),
        weekdays: this.naming.getSubClass('weekdays'),
        scroll: this.naming.getSubClass('scroll'),
        body: this.naming.getSubClass('body')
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
   * Renders CalendarMultiple in desktop or mobile layout depending on resolvedLayout.
   *
   * Рендерит CalendarMultiple в десктопной или мобильной раскладке.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    const isMobile = this.item.i('layout').resolvedLayout === 'mobile'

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
      isMobile
        ? this.renderMobile()
        : [this.renderDesktopHeader(), this.renderDesktopBody()]
    )
  }
}
