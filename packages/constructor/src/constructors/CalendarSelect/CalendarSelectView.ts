import { computed, ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  Datetime,
  DesignLifecycleAbstract,
  GeoRef,
  isArray
} from '@dxtmisha/functional'

import {
  CalendarDate,
  type CalendarDateString,
  type CalendarNavigateEvent,
  type CalendarValue
} from '../Calendar'
import type { CalendarSelectViewEvent, CalendarSelectViewMode } from './basicTypes'
import type { CalendarSelectProps } from './props'
import type { CalendarSelectEmits } from './types'

/** Fallback anchor date used during SSR when no explicit date is provided / Опорная дата по умолчанию для SSR без явного значения */
const SSR_FALLBACK_DATE = '2000-01-01'

/**
 * Coordinates the viewed month/year, drill-down view mode (days, months, years),
 * transition direction, and min/max navigation bounds for CalendarSelect.
 *
 * Координирует отображаемый месяц/год, режим отображения (дни, месяцы, годы),
 * направление анимации и границы навигации min/max для CalendarSelect.
 */
export class CalendarSelectView extends DesignLifecycleAbstract {
  /** Internal uncontrolled view date / Внутренняя неуправляемая дата просмотра */
  protected readonly internalViewDate = ref<CalendarDateString | undefined>(undefined)

  /** Internal uncontrolled view mode / Внутренний неуправляемый режим отображения */
  protected readonly internalViewMode = ref<CalendarSelectViewMode | undefined>(undefined)

  /** Transition direction for MotionAxis / Направление анимации для MotionAxis */
  readonly transitionDirection = ref<'next' | 'back'>('next')

  /**
   * Constructor for CalendarSelectView.
   *
   * Конструктор для CalendarSelectView.
   * @param props component properties / свойства компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param isMounted client mount state ref for SSR-safe default date / флаг монтирования для SSR-безопасной даты по умолчанию
   */
  constructor(
    protected readonly props: Readonly<CalendarSelectProps>,
    protected readonly emits?: ConstrEmit<CalendarSelectEmits>,
    protected readonly isMounted?: Readonly<Ref<boolean>>
  ) {
    super()
  }

  /** Canonical active view date aligned to the first day of its month / Каноническая дата просмотра на первое число месяца */
  readonly activeViewDate = computed<CalendarDateString>(() => {
    if (this.internalViewDate.value) {
      return this.toMonthStart(this.internalViewDate.value)
    }

    const controlled = CalendarDate.normalize(this.props.viewDate)

    if (controlled) {
      return this.toMonthStart(controlled)
    }

    const selected = this.getFirstSelectedDate()

    if (selected) {
      return this.toMonthStart(selected)
    }

    const today = CalendarDate.normalize(this.props.today)

    if (today) {
      return this.toMonthStart(today)
    }

    if (this.isMounted && !this.isMounted.value) {
      return SSR_FALLBACK_DATE
    }

    return this.toMonthStart(new Datetime(undefined, 'date', this.locale).standard())
  })

  /** Localized month and year label for the header button / Локализованная подпись месяца и года для заголовка */
  readonly headerLabel = computed<string>(() => {
    return new Datetime(this.activeViewDate.value, 'year-month', this.locale)
      .locale('year-month', 'long')
  })

  /**
   * Watches external viewDate and viewMode changes to sync back from internal navigation overrides.
   *
   * Отслеживает внешние изменения viewDate и viewMode для синхронизации.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.viewDate,
        () => {
          this.internalViewDate.value = undefined
        }
      ),
      watch(
        () => this.props.viewMode,
        () => {
          this.internalViewMode.value = undefined
        }
      )
    )
  }

  /** Active BCP 47 locale / Активная локаль BCP 47 */
  get locale(): string {
    return this.props.locale || GeoRef.getLocation().value
  }

  /** Normalized minimum selectable date / Нормализованная минимальная дата */
  get minDate(): CalendarDateString | undefined {
    return CalendarDate.normalize(this.props.min)
  }

  /** Normalized maximum selectable date / Нормализованная максимальная дата */
  get maxDate(): CalendarDateString | undefined {
    return CalendarDate.normalize(this.props.max)
  }

  /** Active view mode (days, months, or years) / Активный режим отображения */
  get activeViewMode(): CalendarSelectViewMode {
    return this.internalViewMode.value ?? this.props.viewMode ?? this.props.defaultViewMode ?? 'days'
  }

  /** Active full four-digit year / Активный четырёхзначный год */
  get viewYear(): number {
    return CalendarDate.parseYearMonthDay(this.activeViewDate.value)[0]
  }

  /** Active 1-based month (1-12) / Активный номер месяца (1-12) */
  get viewMonth(): number {
    return CalendarDate.parseYearMonthDay(this.activeViewDate.value)[1]
  }

  /** Whether navigating to the previous month is allowed / Разрешён ли переход к предыдущему месяцу */
  get canGoPrevious(): boolean {
    const minDate = this.minDate

    if (!minDate) {
      return true
    }

    const previousMonth = this.shiftMonth(this.activeViewDate.value, -1)
    const previousMonthPrefix = previousMonth.slice(0, 7)

    return previousMonthPrefix >= minDate.slice(0, 7)
  }

  /** Whether navigating to the next month is allowed / Разрешён ли переход к следующему месяцу */
  get canGoNext(): boolean {
    const maxDate = this.maxDate

    if (!maxDate) {
      return true
    }

    const nextMonth = this.shiftMonth(this.activeViewDate.value, 1)
    const nextMonthPrefix = nextMonth.slice(0, 7)

    return nextMonthPrefix <= maxDate.slice(0, 7)
  }

  /** Canonical ISO date representing today (SSR-safe) / Каноническая дата ISO для сегодняшнего дня (SSR-безопасно) */
  get todayDate(): CalendarDateString | undefined {
    const explicitToday = CalendarDate.normalize(this.props.today)

    if (explicitToday) {
      return explicitToday
    }

    if (this.isMounted && !this.isMounted.value) {
      return undefined
    }

    return new Datetime(undefined, 'date', this.locale).standard()
  }

  /** Whether jumping to today's month is allowed by min/max bounds / Разрешён ли переход на текущий месяц ограничениями min/max */
  get canGoToday(): boolean {
    const today = this.todayDate

    if (!today) {
      return true
    }

    const todayPrefix = today.slice(0, 7)
    const minDate = this.minDate

    if (minDate && todayPrefix < minDate.slice(0, 7)) {
      return false
    }

    const maxDate = this.maxDate

    if (maxDate && todayPrefix > maxDate.slice(0, 7)) {
      return false
    }

    return true
  }

  /** Whether the currently displayed month matches today's month / Совпадает ли отображаемый месяц с текущим месяцем */
  get isTodayMonth(): boolean {
    const today = this.todayDate

    return Boolean(today && this.activeViewDate.value.slice(0, 7) === today.slice(0, 7))
  }

  /**
   * Builds the current view event payload.
   *
   * Формирует полезную нагрузку текущего состояния просмотра.
   * @returns view event payload / полезная нагрузка события просмотра
   */
  getEventPayload(): CalendarSelectViewEvent {
    const viewDate = this.activeViewDate.value
    const [year, month] = CalendarDate.parseYearMonthDay(viewDate)

    return {
      viewDate,
      viewMode: this.activeViewMode,
      year,
      month
    }
  }

  /**
   * Sets the viewed month date and emits update/viewChange events.
   *
   * Устанавливает дату отображаемого месяца и отправляет события обновления.
   * @param date target date string / целевая строка даты
   */
  setViewDate(date: CalendarDateString): void {
    const normalized = CalendarDate.normalize(date)

    if (!normalized) {
      return
    }

    const nextDate = this.toMonthStart(normalized)
    const currentDate = this.activeViewDate.value

    if (nextDate !== currentDate) {
      this.transitionDirection.value = nextDate < currentDate ? 'back' : 'next'
    }

    this.internalViewDate.value = nextDate
    this.emits?.('update:viewDate', nextDate)
    this.emits?.('viewChange', this.getEventPayload())
  }

  /**
   * Sets the active view mode and emits update/viewChange events.
   *
   * Устанавливает активный режим отображения и отправляет события обновления.
   * @param mode target view mode / целевой режим отображения
   */
  setViewMode(mode: CalendarSelectViewMode): void {
    const previousMode = this.activeViewMode

    if (mode === previousMode) {
      return
    }

    const order: Record<CalendarSelectViewMode, number> = {
      days: 0,
      months: 1,
      years: 2
    }

    this.transitionDirection.value = order[mode] < order[previousMode] ? 'back' : 'next'
    this.internalViewMode.value = mode
    this.emits?.('update:viewMode', mode)
    this.emits?.('viewChange', this.getEventPayload())
  }

  /**
   * Toggles between the day grid and year selection view.
   *
   * Переключает между сеткой дней и выбором года.
   */
  toggleViewMode(): void {
    if (this.activeViewMode === 'days') {
      this.setViewMode('years')
      return
    }

    this.setViewMode('days')
  }

  /**
   * Navigates one month backward when allowed by min bounds.
   *
   * Переходит на один месяц назад, если это разрешено ограничением min.
   */
  previousMonth(): void {
    if (!this.canGoPrevious) {
      return
    }

    this.transitionDirection.value = 'back'
    this.setViewDate(this.shiftMonth(this.activeViewDate.value, -1))
  }

  /**
   * Navigates one month forward when allowed by max bounds.
   *
   * Переходит на один месяц вперёд, если это разрешено ограничением max.
   */
  nextMonth(): void {
    if (!this.canGoNext) {
      return
    }

    this.transitionDirection.value = 'next'
    this.setViewDate(this.shiftMonth(this.activeViewDate.value, 1))
  }

  /**
   * Selects a year from the year grid and advances to the month selection view.
   *
   * Выбирает год в сетке годов и переходит к выбору месяца.
   * @param year full four-digit year / четырёхзначный год
   */
  selectYear(year: number): void {
    const nextDate = CalendarDate.formatIsoDate(year, this.viewMonth, 1)

    this.setViewDate(nextDate)
    this.setViewMode('months')
  }

  /**
   * Selects a 1-based month from the month grid and returns to the day grid view.
   *
   * Выбирает месяц (1-12) в сетке месяцев и возвращает к сетке дней.
   * @param month one-based month number (1-12) / номер месяца с единицы (1-12)
   */
  selectMonth(month: number): void {
    const nextDate = CalendarDate.formatIsoDate(this.viewYear, month, 1)

    this.setViewDate(nextDate)
    this.setViewMode('days')
  }

  /**
   * Navigates to the current month and switches back to the day grid.
   *
   * Переходит к текущему месяцу и возвращает к сетке дней.
   */
  goToToday(): void {
    const today = CalendarDate.normalize(this.props.today)
      ?? new Datetime(undefined, 'date', this.locale).standard()

    this.setViewDate(today)
    this.setViewMode('days')
  }

  /**
   * Handles cross-month keyboard navigation emitted by the embedded Calendar.
   *
   * Обрабатывает переход на соседний месяц с клавиатуры из встроенного Calendar.
   * @param event calendar navigate event / событие навигации календаря
   */
  readonly onCalendarNavigate = (event: CalendarNavigateEvent): void => {
    this.setViewDate(`${event.month}-01`)
  }

  /**
   * Aligns a canonical ISO date string to the first day of its month.
   *
   * Выравнивает каноническую строку даты ISO на первое число месяца.
   * @param date canonical ISO date / каноническая дата ISO
   * @returns YYYY-MM-01 date string / строка даты YYYY-MM-01
   */
  protected toMonthStart(date: CalendarDateString): CalendarDateString {
    const [year, month] = CalendarDate.parseYearMonthDay(date)

    return CalendarDate.formatIsoDate(year, month, 1)
  }

  /**
   * Shifts a canonical YYYY-MM-01 date string by a signed month offset.
   *
   * Смещает каноническую дату YYYY-MM-01 на указанное количество месяцев.
   * @param date canonical ISO date / каноническая дата ISO
   * @param offset signed month delta / знаковое смещение в месяцах
   * @returns shifted YYYY-MM-01 date string / смещённая строка даты YYYY-MM-01
   */
  protected shiftMonth(date: CalendarDateString, offset: number): CalendarDateString {
    const [year, month] = CalendarDate.parseYearMonthDay(date)
    const zeroBased = year * 12 + (month - 1) + offset
    const targetYear = Math.floor(zeroBased / 12)
    const targetMonth = zeroBased - targetYear * 12 + 1

    return CalendarDate.formatIsoDate(targetYear, targetMonth, 1)
  }

  /**
   * Extracts the first valid normalized date from the component's modelValue or value prop.
   *
   * Извлекает первую допустимую дату из свойств modelValue или value.
   * @returns normalized ISO date or undefined / нормализованная дата ISO или undefined
   */
  protected getFirstSelectedDate(): CalendarDateString | undefined {
    const rawValue: CalendarValue = this.props.modelValue ?? this.props.value

    if (isArray(rawValue)) {
      for (const entry of rawValue) {
        const normalized = CalendarDate.normalize(entry)

        if (normalized) {
          return normalized
        }
      }

      return undefined
    }

    return CalendarDate.normalize(rawValue)
  }
}
