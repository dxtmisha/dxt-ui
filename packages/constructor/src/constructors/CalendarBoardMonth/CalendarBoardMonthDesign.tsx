import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { CalendarDayItem } from '../Calendar'
import type { WindowControlItem } from '../Window'
import { CalendarBoardMonth } from './CalendarBoardMonth'

import type {
  CalendarBoardEventNormalized,
  CalendarBoardLaneSegment,
  CalendarBoardMonthWeekLayout
} from './basicTypes'
import type { CalendarBoardMonthPropsBasic } from './props'
import type {
  CalendarBoardMonthClasses,
  CalendarBoardMonthComponents,
  CalendarBoardMonthEmits,
  CalendarBoardMonthExpose,
  CalendarBoardMonthSlots
} from './types'

/** Maximum compact event indicator dots rendered inside a mobile month cell / Максимум компактных точек-индикаторов в мобильной ячейке месяца */
const MAX_COMPACT_DOTS = 4

/**
 * CalendarBoardMonthDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarBoardMonthDesign.
 */
export class CalendarBoardMonthDesign<
  COMP extends CalendarBoardMonthComponents,
  EXPOSE extends CalendarBoardMonthExpose,
  CLASSES extends CalendarBoardMonthClasses,
  P extends CalendarBoardMonthPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarBoardMonthEmits,
    EXPOSE,
    CalendarBoardMonthSlots,
    CLASSES,
    P
  > {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: CalendarBoardMonth

  /**
   * Constructor for CalendarBoardMonthDesign.
   *
   * Конструктор для CalendarBoardMonthDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarBoardMonthEmits, P>,
    ItemConstructor: typeof CalendarBoardMonth = CalendarBoardMonth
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
   * Renders a single event pill either via the #event slot or via CalendarEventInclude.
   *
   * Рендерит событие через слот #event или через CalendarEventInclude.
   * @param event normalized event descriptor / нормализованное событие
   * @param segment optional horizontal lane segment metadata / необязательные данные дорожки
   * @returns array of event VNodes / массив VNode события
   */
  readonly renderEventNode = (
    event: CalendarBoardEventNormalized,
    segment?: CalendarBoardLaneSegment
  ): VNode[] => {
    if (this.slots?.event) {
      const customNodes: VNode[] = []
      this.initSlot('event', customNodes, { event, segment })
      return customNodes
    }

    const eventsHelper = this.item.i('events')

    return this.item.i('event').render(
      undefined,
      {
        key: `${event.id}-${segment?.startColumn ?? 'pop'}-${segment?.lane ?? '0'}`,
        label: event.title,
        time: eventsHelper.formatEventTime(event),
        allDay: event.allDay || event.multiDay,
        continuedStart: segment?.continuedStart ?? false,
        continuedEnd: segment?.continuedEnd ?? false,
        icon: event.icon,
        palette: event.palette,
        disabled: event.disabled || this.props.disabled,
        readonly: this.props.readonly,
        onClick: (nativeEvent: MouseEvent) => this.item.onEventClick(event, nativeEvent)
      }
    )
  }

  /**
   * Renders a single day cell inside a week row.
   *
   * Рендерит ячейку одного дня внутри строки недели.
   * @param day static day metadata / метаданные дня
   * @returns day cell VNode / VNode ячейки дня
   */
  readonly renderDayCell = (day: CalendarDayItem): VNode => {
    const eventsHelper = this.item.i('events')
    const dayEvents = eventsHelper.getDayEvents(day.value)
    const label = eventsHelper.formatDayLabel(day.year, day.month, day.day, day.monthStart)
    const isWeekend = this.item.isWeekend(day.weekday)
    const isSelected = this.item.getSelectedDay()?.value === day.value
    const visibleDots = dayEvents.slice(0, MAX_COMPACT_DOTS)

    const headerChildren: VNode[] = []

    if (this.slots?.dayHeader) {
      this.initSlot('dayHeader', headerChildren, {
        day,
        label,
        events: dayEvents
      })
    } else {
      if (this.slots?.dayExtra) {
        const extraNodes: VNode[] = []
        this.initSlot('dayExtra', extraNodes, { day, events: dayEvents })

        if (extraNodes.length > 0) {
          headerChildren.push(
            h('span', { class: this.classes?.value.cellExtra }, extraNodes)
          )
        }
      }

      headerChildren.push(
        h(
          'span',
          {
            class: [
              this.classes?.value.cellNumber,
              day.today ? this.classes?.value.cellNumberToday : undefined
            ]
          },
          label
        )
      )
    }

    return h(
      'div',
      {
        'key': day.value,
        ...this.item.getCellAria(day),
        'data-date': day.value,
        'class': [
          this.classes?.value.cell,
          isSelected ? this.classes?.value.cellSelected : undefined,
          day.outside ? this.classes?.value.cellOutside : undefined,
          isWeekend ? this.classes?.value.cellWeekend : undefined
        ],
        'onClick': (nativeEvent: MouseEvent) => this.item.onDayClick(day.value, nativeEvent)
      },
      [
        h('div', { class: this.classes?.value.cellHeader }, headerChildren),
        visibleDots.length > 0
          ? h(
              'span',
              {
                class: this.classes?.value.cellDots,
                ...this.item.dotsAria
              },
              visibleDots.map(eventItem => h('span', {
                key: `dot-${day.value}-${eventItem.id}`,
                class: this.classes?.value.cellDot
              }))
            )
          : null
      ]
    )
  }

  /**
   * Renders the "+N more" overflow trigger and its Window popover for a day column.
   *
   * Рендерит кнопку переполнения «+N ещё» и её всплывающее окно Window для колонки дня.
   * @param day target day metadata / метаданные дня
   * @param columnIndex zero-based column index (0..6) / индекс колонки (0..6)
   * @param hiddenCount count of collapsed events / количество скрытых событий
   * @returns overflow cell VNode / VNode ячейки переполнения
   */
  readonly renderMoreCell = (
    day: CalendarDayItem,
    columnIndex: number,
    hiddenCount: number
  ): VNode => {
    const eventsHelper = this.item.i('events')
    const allDayEvents = eventsHelper.getDayEvents(day.value)
    const moreLabel = eventsHelper.formatMoreLabel(hiddenCount)

    const popoverWindow = this.item.i('window').render(
      {
        control: (controlProps: WindowControlItem) => this.item.i('button').render(
          undefined,
          mergeProps(
            controlProps.binds,
            this.props.moreButtonAttrs ?? {},
            {
              class: this.classes?.value.moreButton,
              label: moreLabel,
              onClick: (nativeEvent: MouseEvent) => this.item.onMoreClick(day.value, nativeEvent)
            }
          ),
          () => true,
          'moreButton'
        ),
        default: (controlProps: WindowControlItem) => {
          if (this.slots?.morePopover) {
            const customNodes: VNode[] = []
            this.initSlot('morePopover', customNodes, {
              day,
              events: allDayEvents,
              close: () => {
                controlProps.onClick(new MouseEvent('click'))
              }
            })
            return customNodes
          }

          return [
            h('div', { class: this.classes?.value.popover }, [
              h('div', { class: this.classes?.value.popoverHeader }, day.ariaLabel),
              allDayEvents.length > 0
                ? h(
                    'div',
                    { class: this.classes?.value.popoverList },
                    allDayEvents.flatMap(eventItem => this.renderEventNode(eventItem))
                  )
                : h('div', { class: this.classes?.value.popoverEmpty }, this.item.i('text').noEvents ?? 'No events')
            ])
          ]
        }
      },
      {
        key: `window-${day.value}`
      }
    )

    return h(
      'div',
      {
        key: `more-${day.value}`,
        class: this.classes?.value.moreCell,
        style: { gridColumn: String(columnIndex + 1) }
      },
      popoverWindow
    )
  }

  /**
   * Renders a single week row with its 7 day cells, spanning event lanes, and optional overflow triggers.
   *
   * Рендерит строку недели с 7 ячейками дней, дорожками событий и кнопками переполнения.
   * @param layout computed week layout / вычисленная раскладка недели
   * @returns week row VNode / VNode строки недели
   */
  readonly renderWeekRow = (layout: CalendarBoardMonthWeekLayout): VNode => {
    const laneNodes = layout.visibleSegments.map(segment => h(
      'div',
      {
        key: `${segment.event.id}-${segment.startColumn}-${segment.lane}`,
        class: this.classes?.value.laneItem,
        style: {
          gridColumn: `${segment.startColumn + 1} / span ${segment.columnSpan}`,
          gridRow: String(segment.lane + 1)
        }
      },
      this.renderEventNode(segment.event, segment)
    ))

    const moreNodes: VNode[] = []

    for (let columnIndex = 0; columnIndex < layout.week.days.length; columnIndex++) {
      const hiddenCount = layout.hiddenCounts[columnIndex]

      if (hiddenCount > 0) {
        moreNodes.push(
          this.renderMoreCell(layout.week.days[columnIndex], columnIndex, hiddenCount)
        )
      }
    }

    return h(
      'div',
      {
        key: layout.week.key,
        ...this.item.rowAria,
        class: this.classes?.value.week
      },
      [
        h(
          'div',
          { class: this.classes?.value.cells },
          layout.week.days.map(this.renderDayCell)
        ),
        laneNodes.length > 0
          ? h('div', { class: this.classes?.value.lanes }, laneNodes)
          : null,
        moreNodes.length > 0
          ? h('div', { class: this.classes?.value.moreRow }, moreNodes)
          : null
      ]
    )
  }

  /**
   * Renders the compact mobile agenda panel showing all events for the selected day below the month grid.
   *
   * Рендерит компактную мобильную панель списка событий выбранного дня под сеткой месяца.
   * @returns agenda VNode or null / VNode панели списка событий или null
   */
  readonly renderAgenda = (): VNode | null => {
    const selectedDay = this.item.getSelectedDay()

    if (!selectedDay) {
      return null
    }

    const dayEvents = this.item.i('events').getDayEvents(selectedDay.value)

    return h('div', { class: this.classes?.value.agenda }, [
      h('div', { class: this.classes?.value.agendaHeader }, selectedDay.ariaLabel),
      dayEvents.length > 0
        ? h(
            'div',
            { class: this.classes?.value.agendaList },
            dayEvents.flatMap(eventItem => this.renderEventNode(eventItem))
          )
        : h('div', { class: this.classes?.value.agendaEmpty }, this.item.i('text').noEvents ?? 'No events')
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
        weekdays: this.naming.getSubClass('weekdays'),
        grid: this.naming.getSubClass('grid'),
        week: this.naming.getSubClass('week'),
        cells: this.naming.getSubClass('cells'),
        cell: this.naming.getSubClass('cell'),
        cellSelected: this.naming.getSubClass('cellSelected'),
        cellOutside: this.naming.getSubClass('cellOutside'),
        cellWeekend: this.naming.getSubClass('cellWeekend'),
        cellHeader: this.naming.getSubClass('cellHeader'),
        cellNumber: this.naming.getSubClass('cellNumber'),
        cellNumberToday: this.naming.getSubClass('cellNumberToday'),
        cellExtra: this.naming.getSubClass('cellExtra'),
        cellDots: this.naming.getSubClass('cellDots'),
        cellDot: this.naming.getSubClass('cellDot'),
        lanes: this.naming.getSubClass('lanes'),
        laneItem: this.naming.getSubClass('laneItem'),
        moreRow: this.naming.getSubClass('moreRow'),
        moreCell: this.naming.getSubClass('moreCell'),
        moreButton: this.naming.getSubClass('moreButton'),
        popover: this.naming.getSubClass('popover'),
        popoverHeader: this.naming.getSubClass('popoverHeader'),
        popoverList: this.naming.getSubClass('popoverList'),
        popoverEmpty: this.naming.getSubClass('popoverEmpty'),
        agenda: this.naming.getSubClass('agenda'),
        agendaHeader: this.naming.getSubClass('agendaHeader'),
        agendaList: this.naming.getSubClass('agendaList'),
        agendaEmpty: this.naming.getSubClass('agendaEmpty')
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
   * Renders the Month calendar grid with weekday headers and event weeks.
   *
   * Рендерит сетку месяца с заголовками дней недели и неделями событий.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    const weeks = this.item.i('events').weekLayouts.value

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
        ...this.item.i('weekdays').render(),
        h(
          'div',
          { class: this.classes?.value.grid },
          weeks.map(this.renderWeekRow)
        ),
        this.renderAgenda()
      ]
    )
  }
}
