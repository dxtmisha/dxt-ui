import type { Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { TextInclude } from '../../classes/TextInclude'
import type { AriaList } from '../../types/ariaTypes'
import { CalendarDate } from '../Calendar'
import { CalendarEventInclude } from '../CalendarEvent'
import { ScrollbarInclude } from '../Scrollbar'
import { CalendarBoardTimelineData } from './CalendarBoardTimelineData'
import { CalendarBoardTimelineNow } from './CalendarBoardTimelineNow'

import type {
  CalendarBoardEventNormalized,
  CalendarBoardTimelineDay,
  CalendarDateString
} from './basicTypes'
import type { CalendarBoardTimelineProps } from './props'
import type {
  CalendarBoardTimelineComponents,
  CalendarBoardTimelineEmits,
  CalendarBoardTimelineSlots
} from './types'

/** CalendarBoardTimeline dependency constructors type / Тип конструкторов зависимостей CalendarBoardTimeline */
export type CalendarBoardTimelineConstructors = {
  /** Timeline columns, hours, and overlap layout calculator / Калькулятор колонок, часов и пересечений */
  data: typeof CalendarBoardTimelineData
  /** Shared calendar date helper constructor / Конструктор помощника дат календаря */
  date: typeof CalendarDate
  /** Enabled state helper constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Event card/pill include constructor / Конструктор включения CalendarEvent */
  event: typeof CalendarEventInclude
  /** Current-time indicator tracker constructor / Конструктор индикатора текущего времени */
  now: typeof CalendarBoardTimelineNow
  /** Custom scrollbar include constructor / Конструктор включения Scrollbar */
  scrollbar: typeof ScrollbarInclude
  /** Text localization helper constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Orchestrator class for the Day and Week hourly timeline view (CalendarBoardTimeline).
 * Reuses CalendarDate, CalendarBoardLayout, CalendarEvent, and Scrollbar.
 *
 * Класс-оркестратор почасового расписания для режимов «День» и «Неделя» (CalendarBoardTimeline).
 * Переиспользует CalendarDate, CalendarBoardLayout, CalendarEvent и Scrollbar.
 */
export class CalendarBoardTimeline extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarBoardTimelineComponents,
  CalendarBoardTimelineEmits,
  CalendarBoardTimelineSlots,
  CalendarBoardTimelineProps,
  CalendarBoardTimelineConstructors
> {
  /** Default number of visible day columns / Число колонок дней по умолчанию */
  protected readonly defaultDays: number = 7

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarBoardTimelineConstructors> = {
    data: {
      item: CalendarBoardTimelineData,
      parameters: () => [
        this.props,
        () => this.i('date'),
        this.defaultDays
      ]
    },
    date: {
      item: CalendarDate,
      parameters: () => [
        this.props,
        this.isMounted
      ]
    },
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: CalendarEventInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    now: {
      item: CalendarBoardTimelineNow,
      conditions: () => CalendarBoardTimelineNow.is(this.props),
      canCreate: () => CalendarBoardTimelineNow.is(this.props),
      parameters: () => [this.props]
    },
    scrollbar: {
      item: ScrollbarInclude,
      canCreate: () => Boolean(this.components?.is('scrollbar')),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for CalendarBoardTimeline.
   *
   * Конструктор для CalendarBoardTimeline.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarBoardTimelineProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarBoardTimelineComponents, CalendarBoardTimelineProps>,
    slots?: CalendarBoardTimelineSlots,
    emits?: ConstrEmit<CalendarBoardTimelineEmits>,
    constructors?: Partial<CalendarBoardTimelineConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )
  }

  /**
   * WAI-ARIA region attributes for the root timeline container.
   *
   * WAI-ARIA-атрибуты области для корневого контейнера расписания.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly),
      ...this.i('enabled').aria
    }
  }

  /**
   * ARIA attributes for the decorative current-time indicator line.
   *
   * ARIA-атрибуты для декоративной линии текущего времени.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get nowLineAria(): AriaList {
    return AriaStaticInclude.hidden(true)
  }

  /**
   * Returns current-time indicator vertical percentage within the visible hour window, or undefined if out of range / SSR.
   *
   * Возвращает вертикальную позицию индикатора текущего времени в процентах или undefined вне диапазона / в SSR.
   * @returns percentage (0..100) or undefined / процент (0..100) или undefined
   */
  get nowPercent(): number | undefined {
    const minutes = this.callInstance('now', item => item.minutes.value)

    if (minutes === undefined) {
      return undefined
    }

    const data = this.i('data')
    const startMinutes = data.startHour * 60
    const endMinutes = data.endHour * 60

    if (minutes < startMinutes || minutes > endMinutes) {
      return undefined
    }

    return ((minutes - startMinutes) / data.totalMinutes) * 100
  }

  /**
   * Returns ARIA attributes for a day column header button.
   *
   * Возвращает ARIA-атрибуты для кнопки заголовка колонки дня.
   * @param day timeline day descriptor / описание колонки дня
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  getDayHeaderAria(day: CalendarBoardTimelineDay): AriaList {
    return {
      ...AriaStaticInclude.label(day.ariaLabel),
      ...(day.today ? AriaStaticInclude.current('date') : {})
    }
  }

  /**
   * Emits dayClick when a user activates a day column header.
   *
   * Отправляет dayClick при клике по заголовку колонки дня.
   * @param date canonical ISO date / каноническая дата ISO
   * @param nativeEvent triggering mouse event / исходное событие мыши
   */
  readonly onDayClick = (date: CalendarDateString, nativeEvent: MouseEvent): void => {
    if (!this.i('enabled').isEnabled) {
      return
    }

    this.emits?.('dayClick', {
      date,
      events: this.i('data').getDayEvents(date),
      nativeEvent
    })
  }

  /**
   * Emits eventClick when a user clicks an event card or all-day pill.
   *
   * Отправляет eventClick при клике по событию.
   * @param normalized normalized event / нормализованное событие
   * @param nativeEvent triggering mouse event / исходное событие мыши
   */
  readonly onEventClick = (normalized: CalendarBoardEventNormalized, nativeEvent: MouseEvent): void => {
    if (normalized.disabled || !this.i('enabled').isEnabled) {
      return
    }

    this.emits?.('eventClick', {
      event: normalized.original,
      normalized,
      nativeEvent
    })
  }

  /**
   * Emits slotClick when a user clicks an hourly slot cell.
   *
   * Отправляет slotClick при клике по часовому слоту.
   * @param date canonical ISO date / каноническая дата ISO
   * @param hour hour index (0..23) / индекс часа (0..23)
   * @param nativeEvent triggering mouse event / исходное событие мыши
   */
  readonly onSlotClick = (date: CalendarDateString, hour: number, nativeEvent: MouseEvent): void => {
    if (!this.i('enabled').isEnabled) {
      return
    }

    this.emits?.('slotClick', {
      date,
      hour,
      minutes: hour * 60,
      time: `${String(hour).padStart(2, '0')}:00`,
      nativeEvent
    })
  }
}
