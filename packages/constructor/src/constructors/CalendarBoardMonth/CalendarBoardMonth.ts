import { ref, type Ref } from 'vue'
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
import { ButtonInclude } from '../Button'
import { CalendarDate, CalendarGrid, type CalendarDayItem } from '../Calendar'
import { CalendarEventInclude } from '../CalendarEvent'
import { CalendarWeekdaysInclude } from '../CalendarWeekdays'
import { WindowInclude } from '../Window'
import { CalendarBoardMonthEvents } from './CalendarBoardMonthEvents'

import type {
  CalendarBoardEventNormalized,
  CalendarDateString
} from './basicTypes'
import type { CalendarBoardMonthProps } from './props'
import type {
  CalendarBoardMonthComponents,
  CalendarBoardMonthEmits,
  CalendarBoardMonthSlots
} from './types'

/** CalendarBoardMonth dependency constructors type / Тип конструкторов зависимостей CalendarBoardMonth */
export type CalendarBoardMonthConstructors = {
  /** Overflow button include constructor / Конструктор кнопки «+N ещё» */
  button: typeof ButtonInclude
  /** Shared calendar date helper constructor / Конструктор помощника дат календаря */
  date: typeof CalendarDate
  /** Enabled state helper constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Event pill include constructor / Конструктор включения CalendarEvent */
  event: typeof CalendarEventInclude
  /** Per-week event layout engine constructor / Конструктор раскладки событий по неделям */
  events: typeof CalendarBoardMonthEvents
  /** Shared calendar month grid constructor / Конструктор сетки месяца */
  grid: typeof CalendarGrid
  /** Text localization helper constructor / Конструктор локализации текста */
  text: typeof TextInclude
  /** Weekday header include constructor / Конструктор заголовка дней недели */
  weekdays: typeof CalendarWeekdaysInclude
  /** Overflow popover window include constructor / Конструктор всплывающего окна переполнения */
  window: typeof WindowInclude
}

/**
 * Orchestrator class for the full-page bordered CalendarBoardMonth view.
 * Reuses CalendarDate, CalendarGrid, CalendarWeekdays, CalendarEvent, Button, and Window.
 *
 * Класс-оркестратор полноразмерного календарного вида месяца CalendarBoardMonth.
 * Переиспользует CalendarDate, CalendarGrid, CalendarWeekdays, CalendarEvent, Button и Window.
 */
export class CalendarBoardMonth extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarBoardMonthComponents,
  CalendarBoardMonthEmits,
  CalendarBoardMonthSlots,
  CalendarBoardMonthProps,
  CalendarBoardMonthConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarBoardMonthConstructors> = {
    button: {
      item: ButtonInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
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
    events: {
      item: CalendarBoardMonthEvents,
      parameters: () => [
        this.props,
        () => this.i('date'),
        () => this.i('grid'),
        () => this.i('text')
      ]
    },
    grid: {
      item: CalendarGrid,
      parameters: () => [
        this.props,
        () => this.i('date')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    weekdays: {
      item: CalendarWeekdaysInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          locale: this.i('date').locale,
          firstDayOfWeek: this.i('date').firstDayOfWeek.value,
          weekdayFormat: this.props.weekdayFormat ?? 'short',
          isSkeleton: this.props.isSkeleton
        })
      ]
    },
    window: {
      item: WindowInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          adaptive: 'menuWindow',
          width: 'auto',
          autoClose: false
        })
      ]
    }
  }

  /**
   * Constructor for CalendarBoardMonth.
   *
   * Конструктор для CalendarBoardMonth.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarBoardMonthProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarBoardMonthComponents, CalendarBoardMonthProps>,
    slots?: CalendarBoardMonthSlots,
    emits?: ConstrEmit<CalendarBoardMonthEmits>,
    constructors?: Partial<CalendarBoardMonthConstructors>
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

  /** Selected day ISO date for compact mobile agenda view / Выбранная дата для мобильного списка событий */
  protected readonly selectedDate = ref<CalendarDateString | undefined>(undefined)

  /**
   * WAI-ARIA grid attributes for the root month container.
   *
   * WAI-ARIA-атрибуты сетки для корневого контейнера месяца.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('grid'),
      ...AriaStaticInclude.label(this.i('date').monthLabel.value),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly),
      ...this.i('enabled').aria
    }
  }

  /**
   * WAI-ARIA attributes for decorative compact event indicator dots.
   *
   * WAI-ARIA-атрибуты для декоративных компактных точек-индикаторов событий.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get dotsAria(): AriaList {
    return AriaStaticInclude.hidden()
  }

  /**
   * WAI-ARIA row attributes for a week row element.
   *
   * WAI-ARIA-атрибуты строки для элемента недели.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get rowAria(): AriaList {
    return AriaStaticInclude.role('row')
  }

  /**
   * Checks whether a weekday index (0 = Sun, 6 = Sat) should be styled as a weekend column.
   *
   * Проверяет, является ли индекс дня недели выходным при включённой подсветке выходных.
   * @param weekday JS weekday index (0..6) / индекс дня недели JS (0..6)
   * @returns true if weekend highlighting applies / true, если день выходной
   */
  isWeekend(weekday: number): boolean {
    return this.props.highlightWeekends !== false && (weekday === 0 || weekday === 6)
  }

  /**
   * Returns WAI-ARIA gridcell attributes for a single day cell.
   *
   * Возвращает WAI-ARIA-атрибуты gridcell для ячейки дня.
   * @param day static day metadata / метаданные дня
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  getCellAria(day: CalendarDayItem): AriaList {
    return {
      ...AriaStaticInclude.role('gridcell'),
      ...AriaStaticInclude.label(day.ariaLabel),
      ...(day.today ? AriaStaticInclude.current('date') : {})
    }
  }

  /**
   * Returns the active selected day metadata for the compact mobile agenda panel.
   *
   * Возвращает метаданные выбранного дня для компактной мобильной панели списка событий.
   * @returns selected CalendarDayItem or undefined / выбранный CalendarDayItem или undefined
   */
  getSelectedDay(): CalendarDayItem | undefined {
    const days = this.i('grid').days.value

    if (days.length === 0) {
      return undefined
    }

    if (this.selectedDate.value) {
      const explicit = days.find(day => day.value === this.selectedDate.value)

      if (explicit) {
        return explicit
      }
    }

    return days.find(day => day.today && !day.outside)
      ?? days.find(day => !day.outside)
      ?? days[0]
  }

  /**
   * Emits dayClick when a user activates an enabled day cell.
   *
   * Отправляет dayClick при клике по активной ячейке дня.
   * @param date canonical ISO date / каноническая дата ISO
   * @param nativeEvent triggering mouse event / исходное событие мыши
   */
  readonly onDayClick = (date: CalendarDateString, nativeEvent: MouseEvent): void => {
    if (!this.i('enabled').isEnabled) {
      return
    }

    this.selectedDate.value = date

    this.emits?.('dayClick', {
      date,
      events: this.i('events').getDayEvents(date),
      nativeEvent
    })
  }

  /**
   * Emits eventClick when a user clicks an event pill.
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
   * Emits moreClick when a user activates the "+N more" overflow trigger.
   *
   * Отправляет moreClick при клике по кнопке «+N ещё».
   * @param date canonical ISO date / каноническая дата ISO
   * @param nativeEvent triggering mouse event / исходное событие мыши
   */
  readonly onMoreClick = (date: CalendarDateString, nativeEvent: MouseEvent): void => {
    nativeEvent.stopPropagation()

    if (this.i('enabled').isDisabled) {
      return
    }

    this.emits?.('moreClick', {
      date,
      events: this.i('events').getDayEvents(date),
      nativeEvent
    })
  }
}
