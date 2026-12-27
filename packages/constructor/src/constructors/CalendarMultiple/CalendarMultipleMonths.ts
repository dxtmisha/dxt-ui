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
import type { CalendarMultipleMonthItem } from './basicTypes'
import type { CalendarMultipleProps } from './props'
import type { CalendarMultipleEmits } from './types'

/** Fallback anchor date used during SSR when no explicit date is provided / Опорная дата по умолчанию для SSR */
const SSR_FALLBACK_DATE = '2000-01-01'

/**
 * Manages visible month lists for both desktop multi-column and mobile infinite-scroll layouts,
 * keeping month offsets bounded by min/max constraints.
 *
 * Управляет списками отображаемых месяцев для десктопной многоколоночной и мобильной прокручиваемой раскладок
 * с учётом ограничений min/max.
 */
export class CalendarMultipleMonths extends DesignLifecycleAbstract {
  /** Internal uncontrolled desktop base date / Внутренняя неуправляемая базовая дата */
  protected readonly internalViewDate = ref<CalendarDateString | undefined>(undefined)

  /** Current relative month scroll page offset for mobile window / Текущее относительное смещение страницы для мобильного окна */
  readonly scrollPage = ref<number>(0)

  /** MotionAxis transition direction for desktop month shifts / Направление перехода MotionAxis */
  readonly transitionDirection = ref<'next' | 'back'>('next')

  /**
   * Constructor for CalendarMultipleMonths.
   *
   * Конструктор для CalendarMultipleMonths.
   * @param props component properties / свойства компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param isMounted client mount state ref for SSR-safe default date / флаг монтирования для SSR-безопасной даты по умолчанию
   */
  constructor(
    protected readonly props: Readonly<CalendarMultipleProps>,
    protected readonly emits?: ConstrEmit<CalendarMultipleEmits>,
    protected readonly isMounted?: Readonly<Ref<boolean>>
  ) {
    super()
  }

  /** Canonical base anchor date aligned to the first day of its month / Каноническая базовая дата на первое число месяца */
  readonly baseViewDate = computed<CalendarDateString>(() => {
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

  /** Consecutive month descriptors rendered in desktop mode / Последовательные месяцы для десктопного режима */
  readonly desktopMonths = computed<readonly CalendarMultipleMonthItem[]>(() => {
    const count = this.columnCount
    const items: CalendarMultipleMonthItem[] = []

    for (let index = 0; index < count; index++) {
      items.push(this.createMonthItem(index))
    }

    return items
  })

  /** Sliding window month descriptors rendered in mobile infinite scroll mode / Скользящее окно месяцев для мобильного скролла */
  readonly mobileMonths = computed<readonly CalendarMultipleMonthItem[]>(() => {
    const size = this.windowSize
    const half = Math.floor(size / 2)
    const minPage = this.minPage
    const maxPage = this.maxPage
    let startOffset = this.scrollPage.value - half
    let endOffset = startOffset + size - 1

    if (minPage !== undefined && startOffset < minPage) {
      startOffset = minPage
      endOffset = startOffset + size - 1
    }

    if (maxPage !== undefined && endOffset > maxPage) {
      endOffset = maxPage
      if (minPage !== undefined) {
        startOffset = Math.max(minPage, endOffset - size + 1)
      } else {
        startOffset = endOffset - size + 1
      }
    }

    const items: CalendarMultipleMonthItem[] = []

    for (let offset = startOffset; offset <= endOffset; offset++) {
      items.push(this.createMonthItem(offset))
    }

    return items
  })

  /**
   * Watches external viewDate changes to sync back from internal navigation overrides.
   *
   * Отслеживает внешние изменения viewDate для синхронизации.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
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

  /** Normalized minimum date / Нормализованная минимальная дата */
  get minDate(): CalendarDateString | undefined {
    return CalendarDate.normalize(this.props.min)
  }

  /** Normalized maximum date / Нормализованная максимальная дата */
  get maxDate(): CalendarDateString | undefined {
    return CalendarDate.normalize(this.props.max)
  }

  /** Safe desktop column count (>= 1) / Безопасное число колонок на десктопе (>= 1) */
  get columnCount(): number {
    const raw = this.props.columns ?? 2
    return Number.isFinite(raw) && raw >= 1 ? Math.trunc(raw) : 2
  }

  /** Safe mobile sliding window size (>= 3) / Безопасный размер мобильного окна (>= 3) */
  get windowSize(): number {
    const raw = this.props.mobileWindowSize ?? 7
    return Number.isFinite(raw) && raw >= 3 ? Math.trunc(raw) : 7
  }

  /** Minimum allowed relative month offset for mobile MotionScroll / Минимальное смещение страницы для мобильного MotionScroll */
  get minPage(): number | undefined {
    const minDate = this.minDate

    if (!minDate) {
      return undefined
    }

    return this.diffMonths(this.baseViewDate.value, this.toMonthStart(minDate))
  }

  /** Maximum allowed relative month offset for mobile MotionScroll / Максимальное смещение страницы для мобильного MotionScroll */
  get maxPage(): number | undefined {
    const maxDate = this.maxDate

    if (!maxDate) {
      return undefined
    }

    return this.diffMonths(this.baseViewDate.value, this.toMonthStart(maxDate))
  }

  /** Whether navigating backward by one month is permitted / Разрешён ли переход на месяц назад */
  get canGoPrevious(): boolean {
    const minDate = this.minDate

    if (!minDate) {
      return true
    }

    const previousMonth = this.shiftMonth(this.baseViewDate.value, -1)
    return previousMonth.slice(0, 7) >= minDate.slice(0, 7)
  }

  /** Whether navigating forward by one month is permitted / Разрешён ли переход на месяц вперёд */
  get canGoNext(): boolean {
    const maxDate = this.maxDate

    if (!maxDate) {
      return true
    }

    const lastVisible = this.shiftMonth(this.baseViewDate.value, this.columnCount)
    return lastVisible.slice(0, 7) <= maxDate.slice(0, 7)
  }

  /**
   * Sets the base displayed month date and resets mobile scroll offset.
   *
   * Устанавливает базовую дату отображаемого месяца и сбрасывает смещение мобильного скролла.
   * @param date target date string / целевая строка даты
   */
  setViewDate(date: CalendarDateString): void {
    const normalized = CalendarDate.normalize(date)

    if (!normalized) {
      return
    }

    const nextDate = this.toMonthStart(normalized)
    const currentDate = this.baseViewDate.value

    if (nextDate !== currentDate) {
      this.transitionDirection.value = nextDate < currentDate ? 'back' : 'next'
    }

    this.internalViewDate.value = nextDate
    this.scrollPage.value = 0
    this.emits?.('update:viewDate', nextDate)
  }

  /**
   * Shifts desktop display backward by one month.
   *
   * Смещает отображение на один месяц назад.
   */
  previousMonth(): void {
    if (!this.canGoPrevious) {
      return
    }

    this.transitionDirection.value = 'back'
    this.setViewDate(this.shiftMonth(this.baseViewDate.value, -1))
  }

  /**
   * Shifts desktop display forward by one month.
   *
   * Смещает отображение на один месяц вперёд.
   */
  nextMonth(): void {
    if (!this.canGoNext) {
      return
    }

    this.transitionDirection.value = 'next'
    this.setViewDate(this.shiftMonth(this.baseViewDate.value, 1))
  }

  /**
   * Handles keyboard cross-month navigation requests from embedded Calendar instances.
   *
   * Обрабатывает запросы клавиатурной навигации между месяцами из встроенных экземпляров Calendar.
   * @param event navigate event payload / данные события навигации
   */
  readonly onCalendarNavigate = (event: CalendarNavigateEvent): void => {
    const targetMonth = `${event.month}-01`
    const firstVisible = this.baseViewDate.value
    const lastVisible = this.shiftMonth(firstVisible, this.columnCount - 1)

    if (targetMonth < firstVisible) {
      this.setViewDate(targetMonth)
      return
    }

    if (targetMonth > lastVisible) {
      this.setViewDate(this.shiftMonth(targetMonth, -(this.columnCount - 1)))
    }
  }

  /**
   * Updates the active mobile scroll page index.
   *
   * Обновляет активный индекс страницы мобильного скролла.
   * @param page new page offset / новое смещение страницы
   */
  readonly onPageChange = (page: number): void => {
    this.scrollPage.value = page
  }

  /**
   * Creates a localized month descriptor for a signed offset from baseViewDate.
   *
   * Создаёт локализованное описание месяца по знаковому смещению от baseViewDate.
   * @param offset signed month offset / знаковое смещение в месяцах
   * @returns month descriptor / описание месяца
   */
  protected createMonthItem(offset: number): CalendarMultipleMonthItem {
    const viewDate = this.shiftMonth(this.baseViewDate.value, offset)
    const [year, month] = CalendarDate.parseYearMonthDay(viewDate)
    const label = new Datetime(viewDate, 'year-month', this.locale)
      .locale('year-month', 'long')

    return {
      key: viewDate.slice(0, 7),
      viewDate,
      year,
      month,
      label,
      pageIndex: offset
    }
  }

  /**
   * Computes signed month difference (target - origin).
   *
   * Вычисляет знаковую разницу в месяцах (target - origin).
   * @param origin starting YYYY-MM-01 date / начальная дата
   * @param target ending YYYY-MM-01 date / конечная дата
   * @returns signed month count / знаковое число месяцев
   */
  protected diffMonths(origin: CalendarDateString, target: CalendarDateString): number {
    const [originYear, originMonth] = CalendarDate.parseYearMonthDay(origin)
    const [targetYear, targetMonth] = CalendarDate.parseYearMonthDay(target)

    return (targetYear - originYear) * 12 + (targetMonth - originMonth)
  }

  /**
   * Shifts a canonical YYYY-MM-01 date by a signed month offset.
   *
   * Смещает каноническую дату YYYY-MM-01 на указанное число месяцев.
   * @param date canonical date / каноническая дата
   * @param offset signed month delta / знаковое смещение
   * @returns shifted YYYY-MM-01 string / смещённая строка даты
   */
  protected shiftMonth(date: CalendarDateString, offset: number): CalendarDateString {
    const [year, month] = CalendarDate.parseYearMonthDay(date)
    const zeroBased = year * 12 + (month - 1) + offset
    const targetYear = Math.floor(zeroBased / 12)
    const targetMonth = zeroBased - targetYear * 12 + 1

    return CalendarDate.formatIsoDate(targetYear, targetMonth, 1)
  }

  /**
   * Aligns a canonical ISO date string to the first day of its month.
   *
   * Выравнивает каноническую дату ISO на первое число месяца.
   * @param date canonical date / каноническая дата
   * @returns YYYY-MM-01 date string / строка даты YYYY-MM-01
   */
  protected toMonthStart(date: CalendarDateString): CalendarDateString {
    const [year, month] = CalendarDate.parseYearMonthDay(date)

    return CalendarDate.formatIsoDate(year, month, 1)
  }

  /**
   * Extracts the first valid normalized date from modelValue or value props.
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
