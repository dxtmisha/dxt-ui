import { computed, type Ref } from 'vue'
import { Datetime } from '@dxtmisha/functional'

import { CalendarDate } from '../Calendar'
import type { CalendarSelectPeriodItem } from './basicTypes'
import type { CalendarSelectProps } from './props'
import type { CalendarSelectView } from './CalendarSelectView'

/** Default half-span in years around the active year when min/max bounds are unset / Половина диапазона лет вокруг активного года при отсутствии min/max */
const DEFAULT_YEAR_SPAN = 100

/**
 * Generates localized, constraint-aware month and year option grids for CalendarSelect.
 *
 * Формирует локализованные сетки выбора месяцев и лет с учётом ограничений min/max для CalendarSelect.
 */
export class CalendarSelectPeriod {
  /**
   * Constructor for CalendarSelectPeriod.
   *
   * Конструктор для CalendarSelectPeriod.
   * @param props component properties / свойства компонента
   * @param view view state helper getter / геттер помощника состояния просмотра
   * @param isMounted client mount state ref for SSR-safe current period marking / флаг монтирования для SSR-безопасного выделения текущего периода
   */
  constructor(
    protected readonly props: Readonly<CalendarSelectProps>,
    protected readonly view: () => CalendarSelectView,
    protected readonly isMounted?: Readonly<Ref<boolean>>
  ) { }

  /** Current year and month when deterministically available / Текущие год и месяц, когда они доступны детерминированно */
  protected readonly currentYearMonth = computed<readonly [number, number] | undefined>(() => {
    const explicitToday = CalendarDate.normalize(this.props.today)

    if (explicitToday) {
      const [year, month] = CalendarDate.parseYearMonthDay(explicitToday)
      return [year, month]
    }

    if (this.isMounted && !this.isMounted.value) {
      return undefined
    }

    const now = new Datetime(undefined, 'date', this.view().locale.value).standard()
    const [year, month] = CalendarDate.parseYearMonthDay(now)

    return [year, month]
  })

  /** Localized list of 12 months for the active year / Локализованный список 12 месяцев для активного года */
  readonly months = computed<readonly CalendarSelectPeriodItem[]>(() => {
    const view = this.view()
    const year = view.viewYear.value
    const selectedMonth = view.viewMonth.value
    const locale = view.locale.value
    const minMonthKey = view.minDate.value?.slice(0, 7)
    const maxMonthKey = view.maxDate.value?.slice(0, 7)
    const current = this.currentYearMonth.value
    const items: CalendarSelectPeriodItem[] = []

    for (let month = 1; month <= 12; month++) {
      const isoDate = CalendarDate.formatIsoDate(year, month, 1)
      const monthKey = isoDate.slice(0, 7)
      const datetime = new Datetime(isoDate, 'month', locale)
      const disabled = Boolean(
        (minMonthKey && monthKey < minMonthKey)
        || (maxMonthKey && monthKey > maxMonthKey)
      )

      items.push({
        value: month,
        label: datetime.locale('month', 'short'),
        ariaLabel: `${datetime.locale('month', 'long')} ${year}`,
        selected: month === selectedMonth,
        current: Boolean(current && current[0] === year && current[1] === month),
        disabled
      })
    }

    return items
  })

  /** Selectable list of years clamped to min/max and minYear/maxYear / Список доступных лет с учётом min/max и minYear/maxYear */
  readonly years = computed<readonly CalendarSelectPeriodItem[]>(() => {
    const view = this.view()
    const activeYear = view.viewYear.value
    const minBound = view.minDate.value ? CalendarDate.parseYearMonthDay(view.minDate.value)[0] : undefined
    const maxBound = view.maxDate.value ? CalendarDate.parseYearMonthDay(view.maxDate.value)[0] : undefined
    const startYear = this.props.minYear ?? minBound ?? (activeYear - DEFAULT_YEAR_SPAN)
    const endYear = this.props.maxYear ?? maxBound ?? (activeYear + DEFAULT_YEAR_SPAN)
    const safeStart = Math.min(startYear, endYear)
    const safeEnd = Math.max(startYear, endYear)
    const current = this.currentYearMonth.value
    const items: CalendarSelectPeriodItem[] = []

    for (let year = safeStart; year <= safeEnd; year++) {
      const disabled = Boolean(
        (minBound !== undefined && year < minBound)
        || (maxBound !== undefined && year > maxBound)
      )

      items.push({
        value: year,
        label: String(year),
        ariaLabel: String(year),
        selected: year === activeYear,
        current: Boolean(current && current[0] === year),
        disabled
      })
    }

    return items
  })
}
