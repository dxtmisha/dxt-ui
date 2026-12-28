import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { CalendarBoard } from './CalendarBoard'

import type { CalendarBoardView } from './basicTypes'
import type { CalendarBoardProps } from './props'
import type {
  CalendarBoardClasses,
  CalendarBoardComponents,
  CalendarBoardEmits,
  CalendarBoardExpose,
  CalendarBoardSlots
} from './types'

/**
 * CalendarBoardDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarBoardDesign.
 */
export class CalendarBoardDesign<
  COMP extends CalendarBoardComponents,
  EXPOSE extends CalendarBoardExpose,
  CLASSES extends CalendarBoardClasses,
  P extends CalendarBoardProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarBoardEmits,
    EXPOSE,
    CalendarBoardSlots,
    CLASSES,
    P
  > {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: CalendarBoard

  /**
   * Constructor for CalendarBoardDesign.
   *
   * Конструктор для CalendarBoardDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarBoardEmits, P>,
    ItemConstructor: typeof CalendarBoard = CalendarBoard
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
   * Renders the active period title heading.
   *
   * Рендерит заголовок активного периода.
   * @returns title heading VNode / VNode заголовка периода
   */
  readonly renderTitle = (): VNode => {
    const title = this.item.i('state').titleParts.value

    return h('div', { class: this.classes?.value.title }, [
      h('span', { class: this.classes?.value.titleMonth }, title.primary),
      title.secondary
        ? h('span', { class: this.classes?.value.titleYear }, title.secondary)
        : null
    ])
  }

  /**
   * Renders the custom #toolbarCenter slot when provided, otherwise renders the default CalendarBoardViews switcher.
   *
   * Рендерит пользовательский слот #toolbarCenter при наличии, иначе стандартный переключатель CalendarBoardViews.
   * @returns center toolbar VNodes / VNode центральной области тулбара
   */
  readonly renderViews = (): VNode[] => {
    if (this.slots?.toolbarCenter) {
      const customNodes: VNode[] = []
      this.initSlot('toolbarCenter', customNodes, this.item.toolbarSlotData)
      return customNodes
    }

    return this.item.callInstance(
      'views',
      viewsInclude => [
        h(
          'div',
          { class: this.classes?.value.views },
          viewsInclude.render(
            undefined,
            {
              'modelValue': this.item.i('state').getView(),
              'views': this.props.views,
              'showDay': this.props.showDay,
              'showWeek': this.props.showWeek,
              'showMonth': this.props.showMonth,
              'showYear': this.props.showYear,
              'disabled': this.props.disabled,
              'readonly': this.props.readonly,
              'textDay': this.props.textDay,
              'textWeek': this.props.textWeek,
              'textMonth': this.props.textMonth,
              'textYear': this.props.textYear,
              'onUpdate:modelValue': (value: CalendarBoardView) => this.item.onViewSelect(value)
            }
          )
        )
      ],
      []
    )
  }

  /**
   * Renders the Previous, Today, and Next navigation buttons.
   *
   * Рендерит кнопки навигации «Назад», «Сегодня» и «Вперёд».
   * @returns navigation container VNode / VNode контейнера навигации
   */
  readonly renderNavigation = (): VNode => {
    const state = this.item.i('state')
    const button = this.item.i('button')
    const navAttrs = this.props.navigationButtonAttrs ?? {}
    const disabled = Boolean(this.props.disabled)

    return h('div', { class: this.classes?.value.navigation }, [
      ...button.render(
        undefined,
        mergeProps(navAttrs, this.item.navigationPreviousAria, {
          icon: this.props.iconPrevious,
          iconDir: true,
          disabled,
          onClick: () => state.previous()
        }),
        () => true,
        'navigationPrevious'
      ),
      ...(this.props.showToday !== false
        ? button.render(
            undefined,
            mergeProps(navAttrs, this.item.navigationTodayAria, {
              icon: this.props.iconToday,
              disabled,
              onClick: () => state.goToday()
            }),
            () => true,
            'navigationToday'
          )
        : []),
      ...button.render(
        undefined,
        mergeProps(navAttrs, this.item.navigationNextAria, {
          icon: this.props.iconNext,
          iconDir: true,
          disabled,
          onClick: () => state.next()
        }),
        () => true,
        'navigationNext'
      )
    ])
  }

  /**
   * Renders the top toolbar containing title, view switcher, navigation, and custom slots.
   *
   * Рендерит верхнюю панель инструментов с заголовком, переключателем видов, навигацией и слотами.
   * @returns toolbar VNode / VNode панели инструментов
   */
  readonly renderToolbar = (): VNode => {
    const slotData = this.item.toolbarSlotData
    const startChildren: VNode[] = [this.renderTitle()]
    const endChildren: VNode[] = [this.renderNavigation()]

    this.initSlot('toolbarStart', startChildren, slotData)
    this.initSlot('toolbarEnd', endChildren, slotData)

    return h('div', { class: this.classes?.value.toolbar, ...this.item.toolbarAria }, [
      h('div', { class: this.classes?.value.toolbarStart }, startChildren),
      h('div', { class: this.classes?.value.toolbarCenter }, this.renderViews()),
      h('div', { class: this.classes?.value.toolbarEnd }, endChildren)
    ])
  }

  /**
   * Renders the currently active calendar view (Month, Week/Day Timeline, or Year).
   *
   * Рендерит текущий активный вид календаря (Месяц, Неделя/День или Год).
   * @returns array of view VNodes / массив VNode активного вида
   */
  readonly renderActiveView = (): VNode[] => {
    const state = this.item.i('state')
    const view = state.getView()
    const viewDate = state.getViewDate()

    if (view === 'year') {
      return this.item.i('year').render(
        undefined,
        {
          viewDate,
          events: this.props.events,
          locale: this.props.locale,
          firstDayOfWeek: this.props.firstDayOfWeek,
          today: this.props.today,
          showToday: this.props.showToday,
          disabled: this.props.disabled,
          readonly: this.props.readonly,
          isSkeleton: this.props.isSkeleton,
          onMonthClick: this.item.onYearMonthClick,
          onDayClick: this.item.onDayClick
        }
      )
    }

    if (view === 'week' || view === 'day') {
      const scheduleSlots = {
        ...(this.slots?.event ? { event: this.slots.event } : {}),
        ...(this.slots?.timeLabel ? { timeLabel: this.slots.timeLabel } : {})
      }
      const scheduleProps = {
        viewDate,
        events: this.props.events,
        locale: this.props.locale,
        firstDayOfWeek: this.props.firstDayOfWeek,
        today: this.props.today,
        startHour: this.props.startHour,
        endHour: this.props.endHour,
        showToday: this.props.showToday,
        showNowIndicator: this.props.showNowIndicator,
        highlightWeekends: this.props.highlightWeekends,
        bordered: this.props.bordered,
        disabled: this.props.disabled,
        readonly: this.props.readonly,
        isSkeleton: this.props.isSkeleton,
        textAllDay: this.props.textAllDay,
        onEventClick: this.item.onEventClick,
        onDayClick: this.item.onDayClick,
        onSlotClick: this.item.onSlotClick
      }

      return view === 'day'
        ? this.item.i('day').render(scheduleSlots, scheduleProps)
        : this.item.i('week').render(scheduleSlots, scheduleProps)
    }

    const monthSlots = {
      ...(this.slots?.dayHeader ? { dayHeader: this.slots.dayHeader } : {}),
      ...(this.slots?.event ? { event: this.slots.event } : {}),
      ...(this.slots?.dayExtra ? { dayExtra: this.slots.dayExtra } : {}),
      ...(this.slots?.morePopover ? { morePopover: this.slots.morePopover } : {})
    }

    return this.item.i('month').render(
      monthSlots,
      {
        viewDate,
        events: this.props.events,
        locale: this.props.locale,
        firstDayOfWeek: this.props.firstDayOfWeek,
        today: this.props.today,
        showToday: this.props.showToday,
        showOutsideDays: this.props.showOutsideDays,
        fixedWeeks: this.props.fixedWeeks,
        maxVisibleEvents: this.props.maxVisibleEvents,
        highlightWeekends: this.props.highlightWeekends,
        bordered: this.props.bordered,
        disabled: this.props.disabled,
        readonly: this.props.readonly,
        isSkeleton: this.props.isSkeleton,
        textMoreEvents: this.props.textMoreEvents,
        textNoEvents: this.props.textNoEvents,
        onEventClick: this.item.onEventClick,
        onDayClick: this.item.onDayClick,
        onMoreClick: this.item.onMoreClick
      }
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
      getView: () => this.item.i('state').getView(),
      setView: (view: CalendarBoardView) => this.item.i('state').setView(view),
      getViewDate: () => this.item.i('state').getViewDate(),
      setViewDate: (date: string) => this.item.i('state').setViewDate(date),
      previous: () => this.item.i('state').previous(),
      next: () => this.item.i('state').next(),
      goToday: () => this.item.i('state').goToday()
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
        toolbar: this.naming.getSubClass('toolbar'),
        toolbarStart: this.naming.getSubClass('toolbarStart'),
        toolbarCenter: this.naming.getSubClass('toolbarCenter'),
        toolbarEnd: this.naming.getSubClass('toolbarEnd'),
        title: this.naming.getSubClass('title'),
        titleMonth: this.naming.getSubClass('titleMonth'),
        titleYear: this.naming.getSubClass('titleYear'),
        views: this.naming.getSubClass('views'),
        navigation: this.naming.getSubClass('navigation'),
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
   * Renders the CalendarBoard shell with toolbar and active view body.
   *
   * Рендерит оболочку CalendarBoard с тулбаром и активным видом.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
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
        this.renderToolbar(),
        h('div', { class: this.classes?.value.body }, this.renderActiveView())
      ]
    )
  }
}
