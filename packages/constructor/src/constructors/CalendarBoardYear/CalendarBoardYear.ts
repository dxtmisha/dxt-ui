import { computed, type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  Datetime,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { CalendarBoardLayout } from '../../classes/Calendar/CalendarBoardLayout'
import { EnabledInclude } from '../../classes/EnabledInclude'
import type { AriaList } from '../../types/ariaTypes'
import { CalendarDate, CalendarInclude, type CalendarDayEvent } from '../Calendar'

import type {
  CalendarBoardEventNormalized,
  CalendarBoardYearMonthItem,
  CalendarDateString
} from './basicTypes'
import type { CalendarBoardYearProps } from './props'
import type {
  CalendarBoardYearComponents,
  CalendarBoardYearEmits,
  CalendarBoardYearSlots
} from './types'

/** Default maximum event indicator dots per day / Максимум точек-индикаторов на день по умолчанию */
const DEFAULT_MAX_DOTS = 3

/** CalendarBoardYear dependency constructors type / Тип конструкторов зависимостей CalendarBoardYear */
export type CalendarBoardYearConstructors = {
  /** Embedded Calendar mini-month include constructor / Конструктор встроенного Calendar */
  calendar: typeof CalendarInclude
  /** Shared calendar date helper constructor / Конструктор помощника дат календаря */
  date: typeof CalendarDate
  /** Enabled state helper constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
}

/**
 * Orchestrator class for the 12-month CalendarBoardYear overview.
 * Directly reuses Calendar (12 mini-months) and CalendarBoardLayout for event indicator dots.
 *
 * Класс-оркестратор годового вида (12 месяцев) CalendarBoardYear.
 * Переиспользует Calendar (12 мини-месяцев) и CalendarBoardLayout для точек-индикаторов событий.
 */
export class CalendarBoardYear extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarBoardYearComponents,
  CalendarBoardYearEmits,
  CalendarBoardYearSlots,
  CalendarBoardYearProps,
  CalendarBoardYearConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarBoardYearConstructors> = {
    calendar: {
      item: CalendarInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          locale: this.i('date').locale,
          firstDayOfWeek: this.i('date').firstDayOfWeek.value,
          today: this.props.today,
          showToday: this.props.showToday !== false,
          showOutsideDays: false,
          weekdayFormat: 'narrow',
          modelValue: '',
          disabled: this.props.disabled,
          readonly: this.props.readonly,
          isSkeleton: this.props.isSkeleton
        })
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
    }
  }

  /**
   * Constructor for CalendarBoardYear.
   *
   * Конструктор для CalendarBoardYear.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarBoardYearProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarBoardYearComponents, CalendarBoardYearProps>,
    slots?: CalendarBoardYearSlots,
    emits?: ConstrEmit<CalendarBoardYearEmits>,
    constructors?: Partial<CalendarBoardYearConstructors>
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

  /** Twelve localized month descriptors for the active year / Двенадцать локализованных месяцев активного года */
  readonly months = computed<readonly CalendarBoardYearMonthItem[]>(() => {
    const dateHelper = this.i('date')
    const year = dateHelper.viewYear
    const locale = dateHelper.locale
    const list: CalendarBoardYearMonthItem[] = []

    for (let month = 1; month <= 12; month++) {
      const viewDate = CalendarDate.formatIsoDate(year, month, 1)
      const label = new Datetime(viewDate, 'month', locale).locale('month', 'long')

      list.push({
        key: viewDate.slice(0, 7),
        viewDate,
        year,
        month,
        label
      })
    }

    return list
  })

  /** O(1) lookup map from canonical ISO date to events within the active year / Карта O(1) событий по дням года */
  readonly dayEventMap = computed<ReadonlyMap<CalendarDateString, CalendarBoardEventNormalized[]>>(() => {
    const year = this.i('date').viewYear
    const normalized = CalendarBoardLayout.normalizeEvents(this.props.events)

    return CalendarBoardLayout.buildDayEventMap(
      normalized,
      CalendarDate.formatIsoDate(year, 1, 1),
      CalendarDate.formatIsoDate(year, 12, 31)
    )
  })

  /**
   * WAI-ARIA region attributes for the year overview container.
   *
   * WAI-ARIA-атрибуты области для контейнера годового вида.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.label(String(this.i('date').viewYear)),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly),
      ...this.i('enabled').aria
    }
  }

  /**
   * ARIA attributes for decorative event indicator dots inside mini-months.
   *
   * ARIA-атрибуты для декоративных точек-индикаторов событий внутри мини-месяцев.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get dotsAria(): AriaList {
    return AriaStaticInclude.hidden(true)
  }

  /** Safe maximum indicator dots per day cell / Безопасное максимальное число точек в ячейке дня */
  get maxDots(): number {
    const raw = this.props.maxDots ?? DEFAULT_MAX_DOTS
    return Number.isFinite(raw) && raw >= 1 ? Math.trunc(raw) : DEFAULT_MAX_DOTS
  }

  /**
   * Returns all events occurring on the specified ISO date.
   *
   * Возвращает все события на указанную дату ISO.
   * @param date canonical ISO date / каноническая дата ISO
   * @returns active events for the day / активные события дня
   */
  getDayEvents(date: CalendarDateString): readonly CalendarBoardEventNormalized[] {
    return this.dayEventMap.value.get(date) ?? []
  }

  /**
   * Handles mini-month day selection and emits dayClick.
   *
   * Обрабатывает клик по дню в мини-месяце и отправляет dayClick.
   * @param payload calendar day selection payload / данные выбора дня
   */
  readonly onCalendarSelect = (payload: CalendarDayEvent): void => {
    if (!payload.date || !this.i('enabled').isEnabled) {
      return
    }

    this.emits?.('dayClick', {
      date: payload.date,
      events: this.getDayEvents(payload.date),
      nativeEvent: new MouseEvent('click')
    })
  }

  /**
   * Emits monthClick when a user clicks a month title header.
   *
   * Отправляет monthClick при клике по заголовку месяца.
   * @param item target month descriptor / описание месяца
   * @param nativeEvent triggering mouse event / исходное событие мыши
   */
  readonly onMonthClick = (item: CalendarBoardYearMonthItem, nativeEvent: MouseEvent): void => {
    if (!this.i('enabled').isEnabled) {
      return
    }

    this.emits?.('monthClick', {
      year: item.year,
      month: item.month,
      viewDate: item.viewDate,
      nativeEvent
    })
  }
}
