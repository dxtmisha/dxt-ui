import { computed, ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  Datetime,
  DesignLifecycleAbstract,
  GeoRef
} from '@dxtmisha/functional'

import { CalendarDate } from '../Calendar'
import { CalendarBoardViews } from '../CalendarBoardViews'
import type {
  CalendarBoardTitleParts,
  CalendarBoardView,
  CalendarDateString
} from './basicTypes'
import type { CalendarBoardProps } from './props'
import type { CalendarBoardEmits } from './types'

/** Fallback anchor date used during SSR when no explicit date is supplied / Опорная дата по умолчанию для SSR */
const SSR_FALLBACK_DATE = '2000-01-01'

/**
 * Manages active view mode, active anchor date, period navigation, and localized heading formatting for CalendarBoard.
 *
 * Управляет режимом просмотра, опорной датой, навигацией по периодам и локализованным заголовком для CalendarBoard.
 */
export class CalendarBoardState extends DesignLifecycleAbstract {
  /** Internal view override when uncontrolled / Внутреннее состояние режима просмотра */
  protected readonly internalView = ref<CalendarBoardView | undefined>(undefined)

  /** Internal anchor date override when uncontrolled / Внутреннее состояние опорной даты */
  protected readonly internalViewDate = ref<CalendarDateString | undefined>(undefined)

  /**
   * Constructor for CalendarBoardState.
   *
   * Конструктор для CalendarBoardState.
   * @param props component properties / свойства компонента
   * @param emits component event emitter / эмиттер событий компонента
   * @param isMounted client mount state ref for SSR-safe default date / флаг монтирования для SSR-безопасной даты
   */
  constructor(
    protected readonly props: Readonly<CalendarBoardProps>,
    protected readonly emits?: ConstrEmit<CalendarBoardEmits>,
    protected readonly isMounted?: Readonly<Ref<boolean>>
  ) {
    super()
  }

  /** Available view list / Список доступных режимов просмотра */
  readonly views = computed<readonly CalendarBoardView[]>(() => CalendarBoardViews.resolveViews(this.props))

  /** Resolved active view mode / Текущий активный режим просмотра */
  readonly activeView = computed<CalendarBoardView>(() => {
    const preferred = this.internalView.value ?? this.props.view ?? 'month'
    const available = this.views.value

    if (available.length > 0 && !available.includes(preferred)) {
      return available[0]
    }

    return preferred
  })

  /** Resolved canonical anchor date / Текущая каноническая опорная дата */
  readonly activeViewDate = computed<CalendarDateString>(() => {
    if (this.internalViewDate.value) {
      return this.internalViewDate.value
    }

    const explicit = CalendarDate.normalize(this.props.viewDate)

    if (explicit) {
      return explicit
    }

    const today = CalendarDate.normalize(this.props.today)

    if (today) {
      return today
    }

    if (this.isMounted && !this.isMounted.value) {
      return SSR_FALLBACK_DATE
    }

    return new Datetime(undefined, 'date', this.locale).standard()
  })

  /** Localized period title split into primary and optional secondary parts / Локализованный заголовок периода */
  readonly titleParts = computed<CalendarBoardTitleParts>(() => {
    const view = this.activeView.value
    const anchor = this.activeViewDate.value
    const [year, month, day] = CalendarDate.parseYearMonthDay(anchor)
    const locale = this.locale

    if (view === 'year') {
      return {
        primary: String(year)
      }
    }

    if (view === 'day') {
      const sample = new Date(year, month - 1, day)
      const formatted = this.formatDate(sample, locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })

      return {
        primary: formatted ?? anchor
      }
    }

    if (view === 'week') {
      const firstDay = this.props.firstDayOfWeek ?? new Datetime(anchor, 'date', locale).getFirstDayCode()
      const weekStart = CalendarDate.getWeekStart(anchor, firstDay)
      const weekEnd = CalendarDate.addDays(weekStart, 6)
      const [startYear, startMonth, startDay] = CalendarDate.parseYearMonthDay(weekStart)
      const [endYear, endMonth, endDay] = CalendarDate.parseYearMonthDay(weekEnd)
      const startLabel = this.formatDate(new Date(startYear, startMonth - 1, startDay), locale, {
        day: 'numeric',
        month: 'short'
      }) ?? weekStart
      const endLabel = this.formatDate(new Date(endYear, endMonth - 1, endDay), locale, {
        day: 'numeric',
        month: 'short'
      }) ?? weekEnd

      return {
        primary: `${startLabel} – ${endLabel}`,
        secondary: startYear === endYear ? String(startYear) : `${startYear}–${endYear}`
      }
    }

    // Month view: e.g. primary 'December', secondary '2026'
    const sample = new Date(year, month - 1, 1)
    const monthName = this.formatDate(sample, locale, { month: 'long' }) ?? String(month)
    const capitalized = monthName.length > 0
      ? monthName[0].toUpperCase() + monthName.slice(1)
      : monthName

    return {
      primary: capitalized,
      secondary: String(year)
    }
  })

  /**
   * Syncs internal overrides back when controlled props change externally.
   *
   * Синхронизирует внутренние переопределения при внешнем изменении управляемых свойств.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.view,
        () => {
          this.internalView.value = undefined
        }
      )
    )
    this.registerWatch(
      watch(
        () => this.props.viewDate,
        () => {
          this.internalViewDate.value = undefined
        }
      )
    )
  }

  /** Active BCP 47 locale / Активная локаль BCP 47 */
  get locale(): string {
    return this.props.locale || GeoRef.getLocation().value
  }

  /**
   * Returns current active view mode.
   *
   * Возвращает текущий режим просмотра.
   * @returns active CalendarBoardView / активный режим
   */
  getView(): CalendarBoardView {
    return this.activeView.value
  }

  /**
   * Switches active view mode and emits update:view and navigate.
   *
   * Переключает режим просмотра и отправляет update:view и navigate.
   * @param view target view mode / целевой режим просмотра
   */
  setView(view: CalendarBoardView): void {
    if (this.activeView.value === view) {
      return
    }

    this.internalView.value = view
    this.emits?.('update:view', view)
    this.emits?.('navigate', {
      view,
      viewDate: this.activeViewDate.value
    })
  }

  /**
   * Returns current canonical anchor date.
   *
   * Возвращает текущую опорную дату ISO.
   * @returns canonical ISO date / каноническая дата ISO
   */
  getViewDate(): CalendarDateString {
    return this.activeViewDate.value
  }

  /**
   * Updates active anchor date and emits update:viewDate and navigate.
   *
   * Обновляет опорную дату и отправляет update:viewDate и navigate.
   * @param date target date / целевая дата
   */
  setViewDate(date: CalendarDateString): void {
    const normalized = CalendarDate.normalize(date)

    if (!normalized) {
      return
    }

    this.internalViewDate.value = normalized
    this.emits?.('update:viewDate', normalized)
    this.emits?.('navigate', {
      view: this.activeView.value,
      viewDate: normalized
    })
  }

  /**
   * Navigates backward by one unit matching the active view mode.
   *
   * Переходит на один период назад в зависимости от активного режима.
   */
  previous(): void {
    this.step(-1)
  }

  /**
   * Navigates forward by one unit matching the active view mode.
   *
   * Переходит на один период вперёд в зависимости от активного режима.
   */
  next(): void {
    this.step(1)
  }

  /**
   * Jumps anchor date to today (or explicit props.today when provided).
   *
   * Переходит к сегодняшней дате (или явно заданной props.today).
   */
  goToday(): void {
    const target = CalendarDate.normalize(this.props.today)
      ?? new Datetime(undefined, 'date', this.locale).standard()

    this.setViewDate(target)
  }

  /**
   * Steps anchor date by signed direction (-1 or +1) according to active view.
   *
   * Смещает опорную дату в заданном направлении согласно активному режиму.
   * @param direction signed step (-1 or +1) / знаковое направление
   */
  protected step(direction: -1 | 1): void {
    const view = this.activeView.value
    const current = this.activeViewDate.value

    if (view === 'day') {
      this.setViewDate(CalendarDate.addDays(current, direction))
      return
    }

    if (view === 'week') {
      this.setViewDate(CalendarDate.addDays(current, direction * 7))
      return
    }

    if (view === 'year') {
      this.setViewDate(CalendarDate.addYears(current, direction))
      return
    }

    this.setViewDate(CalendarDate.addMonths(current, direction))
  }

  /**
   * Formats a JS Date via Intl.DateTimeFormat safely across Node/browser runtimes.
   *
   * Безопасно форматирует объект Date через Intl.DateTimeFormat.
   * @param value JS Date / объект Date
   * @param locale BCP 47 locale / локаль BCP 47
   * @param options Intl formatting options / параметры Intl
   * @returns formatted string or undefined / отформатированная строка или undefined
   */
  protected formatDate(
    value: Date,
    locale: string,
    options: Intl.DateTimeFormatOptions
  ): string | undefined {
    if (
      typeof Intl === 'undefined'
      || typeof Intl.DateTimeFormat === 'undefined'
    ) {
      return undefined
    }

    try {
      return new Intl.DateTimeFormat(locale, options).format(value)
    } catch {
      return undefined
    }
  }
}
