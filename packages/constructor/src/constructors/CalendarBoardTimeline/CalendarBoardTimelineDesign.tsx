import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { CalendarBoardTimeline } from './CalendarBoardTimeline'

import type {
  CalendarBoardLaneSegment,
  CalendarBoardTimedSegment,
  CalendarBoardTimelineDay,
  CalendarBoardTimelineHour
} from './basicTypes'
import type { CalendarBoardTimelinePropsBasic } from './props'
import type {
  CalendarBoardTimelineClasses,
  CalendarBoardTimelineComponents,
  CalendarBoardTimelineEmits,
  CalendarBoardTimelineExpose,
  CalendarBoardTimelineSlots
} from './types'

/**
 * CalendarBoardTimelineDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CalendarBoardTimelineDesign.
 */
export class CalendarBoardTimelineDesign<
  COMP extends CalendarBoardTimelineComponents,
  EXPOSE extends CalendarBoardTimelineExpose,
  CLASSES extends CalendarBoardTimelineClasses,
  P extends CalendarBoardTimelinePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CalendarBoardTimelineEmits,
    EXPOSE,
    CalendarBoardTimelineSlots,
    CLASSES,
    P
  > {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: CalendarBoardTimeline

  /**
   * Constructor for CalendarBoardTimelineDesign.
   *
   * Конструктор для CalendarBoardTimelineDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CalendarBoardTimelineEmits, P>,
    ItemConstructor: typeof CalendarBoardTimeline = CalendarBoardTimeline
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
   * Builds the responsive CSS grid-template-columns value for multi-day vs single-day views.
   *
   * Формирует адаптивное значение grid-template-columns для многодневного и однодневного видов.
   * @param columnsCount number of day columns / количество колонок дней
   * @returns CSS grid-template-columns string / строка CSS grid-template-columns
   */
  protected getColumnsTemplate(columnsCount: number): string {
    return columnsCount > 1
      ? `repeat(${columnsCount}, minmax(var(--sys-timeline-column-min, 0px), 1fr))`
      : 'minmax(0, 1fr)'
  }

  /**
   * Renders the sticky column header row showing weekday labels and day numbers.
   *
   * Рендерит заголовок колонок дней с днями недели и числами.
   * @returns header VNode / VNode заголовка
   */
  readonly renderHeader = (): VNode => {
    const columns = this.item.i('data').dayColumns.value

    return h('div', { class: this.classes?.value.header }, [
      h('div', { class: this.classes?.value.headerGutter }),
      h(
        'div',
        {
          class: this.classes?.value.headerDays,
          style: { gridTemplateColumns: this.getColumnsTemplate(columns.length) }
        },
        columns.map((day: CalendarBoardTimelineDay) => {
          const children: VNode[] = []

          if (this.slots?.dayHeader) {
            this.initSlot('dayHeader', children, { day })
          } else {
            children.push(
              h('span', { class: this.classes?.value.headerWeekday }, day.weekdayLabel),
              h(
                'span',
                {
                  class: [
                    this.classes?.value.headerNumber,
                    day.today ? this.classes?.value.headerNumberToday : undefined
                  ]
                },
                String(day.day)
              )
            )
          }

          return h(
            'button',
            {
              key: day.date,
              type: 'button',
              ...this.item.getDayHeaderAria(day),
              class: [
                this.classes?.value.headerDay,
                day.today ? this.classes?.value.headerDayToday : undefined,
                day.weekend ? this.classes?.value.headerDayWeekend : undefined
              ],
              onClick: (nativeEvent: MouseEvent) => this.item.onDayClick(day.date, nativeEvent)
            },
            children
          )
        })
      )
    ])
  }

  /**
   * Renders the all-day / multi-day events banner strip above the hourly grid when events exist.
   *
   * Рендерит полосу событий на весь день и многодневных над почасовой сеткой при наличии таких событий.
   * @returns all-day strip VNode or null / VNode полосы all-day или null
   */
  readonly renderAllDayStrip = (): VNode | null => {
    const data = this.item.i('data')
    const segments = data.allDaySegments.value

    if (segments.length === 0) {
      return null
    }

    const columnsCount = data.dayColumns.value.length

    return h('div', { class: this.classes?.value.allDay }, [
      h('div', { class: this.classes?.value.allDayGutter }, this.item.i('text').allDay ?? 'All day'),
      h(
        'div',
        {
          class: this.classes?.value.allDayLanes,
          style: { gridTemplateColumns: this.getColumnsTemplate(columnsCount) }
        },
        segments.map((segment: CalendarBoardLaneSegment) => h(
          'div',
          {
            key: `allday-${segment.event.id}-${segment.startColumn}-${segment.lane}`,
            class: this.classes?.value.allDayItem,
            style: {
              gridColumn: `${segment.startColumn + 1} / span ${segment.columnSpan}`,
              gridRow: String(segment.lane + 1)
            }
          },
          this.renderAllDayEvent(segment)
        ))
      )
    ])
  }

  /**
   * Renders a single all-day event pill inside the banner strip.
   *
   * Рендерит одно событие в полосе all-day.
   * @param segment lane segment descriptor / описание дорожки
   * @returns array of event VNodes / массив VNode события
   */
  readonly renderAllDayEvent = (segment: CalendarBoardLaneSegment): VNode[] => {
    if (this.slots?.event) {
      const customNodes: VNode[] = []
      this.initSlot('event', customNodes, {
        event: segment.event,
        allDay: true,
        laneSegment: segment
      })
      return customNodes
    }

    return this.item.i('event').render(
      undefined,
      {
        label: segment.event.title,
        allDay: true,
        continuedStart: segment.continuedStart,
        continuedEnd: segment.continuedEnd,
        icon: segment.event.icon,
        palette: segment.event.palette,
        disabled: segment.event.disabled || this.props.disabled,
        readonly: this.props.readonly,
        onClick: (nativeEvent: MouseEvent) => this.item.onEventClick(segment.event, nativeEvent)
      }
    )
  }

  /**
   * Renders a positioned timed event block inside a day column.
   *
   * Рендерит позиционированный временной блок события внутри колонки дня.
   * @param segment timed segment geometry / геометрия временного блока
   * @returns positioned block VNode or null / позиционированный VNode или null
   */
  readonly renderTimedEvent = (segment: CalendarBoardTimedSegment): VNode | null => {
    const data = this.item.i('data')
    const windowStart = data.startHour * 60
    const windowEnd = data.endHour * 60
    const visibleStart = Math.max(windowStart, segment.startMinutes)
    const visibleEnd = Math.min(windowEnd, segment.endMinutes)

    if (visibleEnd <= visibleStart) {
      return null
    }

    const topPercent = ((visibleStart - windowStart) / data.totalMinutes) * 100
    const heightPercent = ((visibleEnd - visibleStart) / data.totalMinutes) * 100
    const widthPercent = 100 / segment.columnCount
    const startPercent = segment.columnIndex * widthPercent

    let content: VNode[]

    if (this.slots?.event) {
      content = []
      this.initSlot('event', content, {
        event: segment.event,
        allDay: false,
        timedSegment: segment
      })
    } else {
      content = this.item.i('event').render(
        undefined,
        {
          label: segment.event.title,
          description: segment.event.description,
          time: data.formatTimeRange(segment.startMinutes, segment.endMinutes),
          card: true,
          icon: segment.event.icon,
          palette: segment.event.palette,
          disabled: segment.event.disabled || this.props.disabled,
          readonly: this.props.readonly,
          onClick: (nativeEvent: MouseEvent) => this.item.onEventClick(segment.event, nativeEvent)
        }
      )
    }

    return h(
      'div',
      {
        key: `timed-${segment.event.id}-${segment.startMinutes}`,
        class: this.classes?.value.eventItem,
        style: {
          top: `${topPercent}%`,
          height: `${heightPercent}%`,
          insetInlineStart: `${startPercent}%`,
          width: `${widthPercent}%`
        }
      },
      content
    )
  }

  /**
   * Renders the scrollable hourly body containing the time gutter and day columns.
   *
   * Рендерит прокручиваемое тело расписания со шкалой времени и колонками дней.
   * @returns body VNode / VNode тела расписания
   */
  readonly renderScrollBody = (): VNode => {
    const data = this.item.i('data')
    const hours = data.hours.value
    const columns = data.dayColumns.value
    const nowPercent = this.item.nowPercent

    const renderBodyContent = (): VNode[] => [
      h('div', { class: this.classes?.value.body }, [
        h(
          'div',
          { class: this.classes?.value.gutter },
          hours.map((hourItem: CalendarBoardTimelineHour) => {
            const labelNodes: VNode[] = []

            if (this.slots?.timeLabel) {
              this.initSlot('timeLabel', labelNodes, { hour: hourItem })
            }

            return h(
              'div',
              {
                key: hourItem.hour,
                class: this.classes?.value.gutterHour
              },
              labelNodes.length > 0 ? labelNodes : hourItem.label
            )
          })
        ),
        h(
          'div',
          {
            class: this.classes?.value.columns,
            style: { gridTemplateColumns: this.getColumnsTemplate(columns.length) }
          },
          columns.map((day: CalendarBoardTimelineDay) => h(
            'div',
            {
              'key': day.date,
              'data-date': day.date,
              'class': [
                this.classes?.value.column,
                day.today ? this.classes?.value.columnToday : undefined,
                day.weekend ? this.classes?.value.columnWeekend : undefined
              ]
            },
            [
              ...hours.map((hourItem: CalendarBoardTimelineHour) => h(
                'div',
                {
                  'key': `${day.date}-${hourItem.hour}`,
                  'data-hour': hourItem.hour,
                  'class': this.classes?.value.slot,
                  'onClick': (nativeEvent: MouseEvent) => this.item.onSlotClick(day.date, hourItem.hour, nativeEvent)
                }
              )),
              h(
                'div',
                { class: this.classes?.value.eventsLayer },
                day.timedSegments.map(this.renderTimedEvent)
              ),
              day.today && nowPercent !== undefined
                ? h(
                    'div',
                    {
                      class: this.classes?.value.nowLine,
                      style: { top: `${nowPercent}%` },
                      ...this.item.nowLineAria
                    },
                    [h('span', { class: this.classes?.value.nowDot })]
                  )
                : null
            ]
          ))
        )
      ])
    ]

    const scrollBinds = {
      class: this.classes?.value.scroll
    }

    return this.item.callInstance(
      'scrollbar',
      item => item.render(renderBodyContent, scrollBinds, 'div')[0]!,
      () => h('div', scrollBinds, renderBodyContent())
    )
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
        viewport: this.naming.getSubClass('viewport'),
        header: this.naming.getSubClass('header'),
        headerGutter: this.naming.getSubClass('headerGutter'),
        headerDays: this.naming.getSubClass('headerDays'),
        headerDay: this.naming.getSubClass('headerDay'),
        headerDayToday: this.naming.getSubClass('headerDayToday'),
        headerDayWeekend: this.naming.getSubClass('headerDayWeekend'),
        headerWeekday: this.naming.getSubClass('headerWeekday'),
        headerNumber: this.naming.getSubClass('headerNumber'),
        headerNumberToday: this.naming.getSubClass('headerNumberToday'),
        allDay: this.naming.getSubClass('allDay'),
        allDayGutter: this.naming.getSubClass('allDayGutter'),
        allDayLanes: this.naming.getSubClass('allDayLanes'),
        allDayItem: this.naming.getSubClass('allDayItem'),
        scroll: this.naming.getSubClass('scroll'),
        body: this.naming.getSubClass('body'),
        gutter: this.naming.getSubClass('gutter'),
        gutterHour: this.naming.getSubClass('gutterHour'),
        columns: this.naming.getSubClass('columns'),
        column: this.naming.getSubClass('column'),
        columnToday: this.naming.getSubClass('columnToday'),
        columnWeekend: this.naming.getSubClass('columnWeekend'),
        slot: this.naming.getSubClass('slot'),
        eventsLayer: this.naming.getSubClass('eventsLayer'),
        eventItem: this.naming.getSubClass('eventItem'),
        nowLine: this.naming.getSubClass('nowLine'),
        nowDot: this.naming.getSubClass('nowDot')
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
   * Renders the full Day/Week timeline layout.
   *
   * Рендерит полную раскладку расписания (День/Неделя).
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
        h(
          'div',
          { class: this.classes?.value.viewport },
          [
            this.renderHeader(),
            this.renderAllDayStrip(),
            this.renderScrollBody()
          ]
        )
      ]
    )
  }
}
