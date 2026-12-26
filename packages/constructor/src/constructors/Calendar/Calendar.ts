import { computed, ref } from 'vue'
import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { CalendarItemInclude, type CalendarItemProps } from '../CalendarItem'
import { CalendarWeekdaysInclude } from '../CalendarWeekdays'

import { CalendarControl } from './CalendarControl'
import { CalendarDate } from './CalendarDate'
import { CalendarEmit } from './CalendarEmit'
import { CalendarEvent } from './CalendarEvent'
import { CalendarGrid } from './CalendarGrid'
import { CalendarHover } from './CalendarHover'
import { CalendarSelection } from './CalendarSelection'

import type { AriaList } from '../../types/ariaTypes'
import type {
  CalendarDateString,
  CalendarDayItem,
  CalendarDayView,
  CalendarValue
} from './basicTypes'
import type { CalendarProps } from './props'
import type {
  CalendarComponents,
  CalendarEmits,
  CalendarSlots
} from './types'

/** Calendar dependency constructors type / Тип конструкторов зависимостей Calendar */
export type CalendarConstructors = {
  /** CalendarItem inclusion helper constructor / Конструктор подключения ячеек CalendarItem */
  calendarItem: typeof CalendarItemInclude
  /** CalendarWeekdays inclusion helper constructor / Конструктор подключения строки дней недели CalendarWeekdays */
  calendarWeekdays: typeof CalendarWeekdaysInclude
  /** Keyboard focus and navigation controller constructor / Конструктор контроллера фокуса и клавиатурной навигации */
  control: typeof CalendarControl
  /** Date normalization and bounds helper constructor / Конструктор помощника нормализации и границ дат */
  date: typeof CalendarDate
  /** Event emitter helper constructor / Конструктор помощника отправки событий */
  emit: typeof CalendarEmit
  /** Enabled state include constructor / Конструктор помощника состояния активности */
  enabled: typeof EnabledInclude
  /** Interaction event coordinator constructor / Конструктор координатора событий взаимодействия */
  event: typeof CalendarEvent
  /** Calendar grid generator constructor / Конструктор генератора сетки календаря */
  grid: typeof CalendarGrid
  /** Range hover preview manager constructor / Конструктор менеджера предпросмотра диапазона при наведении */
  hover: typeof CalendarHover
  /** Model value synchronization constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<CalendarValue>
  /** Single and range selection manager constructor / Конструктор менеджера одиночного и диапазонного выбора */
  selection: typeof CalendarSelection
  /** Localized text include constructor / Конструктор помощника локализованных текстов */
  text: typeof TextInclude
}

/**
 * Calendar orchestrator class.
 * Composes CalendarWeekdays and CalendarItem sub-constructors while coordinating date normalization,
 * month grid generation, single/range selection, hover previews, WAI-ARIA grid semantics, and keyboard navigation.
 *
 * Класс-оркестратор компонента Calendar.
 * Объединяет подконструкторы CalendarWeekdays и CalendarItem, координируя нормализацию дат,
 * генерацию сетки месяца, одиночный и диапазонный выбор, предпросмотр наведения, семантику WAI-ARIA grid и клавиатурную навигацию.
 */
export class Calendar extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarComponents,
  CalendarEmits,
  CalendarSlots,
  CalendarProps,
  CalendarConstructors
> {
  /** Shared reactive focused ISO date enabling lazy control creation without losing reactivity / Общая реактивная дата фокуса для ленивого создания контроллера */
  protected readonly focusedDateState = ref<CalendarDateString | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CalendarConstructors> = {
    calendarItem: {
      item: CalendarItemInclude,
      canCreate: () => this.props.showDays !== false,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          readonly: this.props.readonly,
          isSkeleton: this.props.isSkeleton
        })
      ]
    },
    calendarWeekdays: {
      item: CalendarWeekdaysInclude,
      canCreate: () => this.props.showWeekdays !== false,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          locale: this.i('date').locale.value,
          firstDayOfWeek: this.i('date').firstDayOfWeek.value,
          weekdayFormat: this.props.weekdayFormat,
          isSkeleton: this.props.isSkeleton
        })
      ]
    },
    control: {
      item: CalendarControl,
      parameters: () => [
        this.props,
        this.element,
        () => this.i('date'),
        () => this.i('emit'),
        () => this.i('enabled'),
        () => this.i('grid'),
        () => this.callInstance('hover', item => item),
        () => this.i('selection'),
        this.focusedDateState
      ]
    },
    date: {
      item: CalendarDate,
      parameters: () => [
        this.props,
        this.isMounted
      ]
    },
    emit: {
      item: CalendarEmit,
      parameters: () => [
        this.emits
      ]
    },
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props
      ]
    },
    event: {
      item: CalendarEvent,
      parameters: () => [
        () => this.i('control'),
        () => this.i('date'),
        () => this.i('emit'),
        () => this.i('enabled'),
        () => this.i('grid'),
        () => this.callInstance('hover', item => item),
        () => this.i('selection'),
        (item: CalendarDayItem) => this.getDayView(item)
      ]
    },
    grid: {
      item: CalendarGrid,
      parameters: () => [
        this.props,
        () => this.i('date')
      ]
    },
    hover: {
      item: CalendarHover,
      canCreate: () => Boolean(this.props.range),
      parameters: () => [
        this.props,
        () => this.i('selection')
      ]
    },
    model: {
      item: ModelValueInclude<CalendarValue>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => this.props.modelValue ?? this.props.value),
        () => this.props.readonly
      ]
    },
    selection: {
      item: CalendarSelection,
      parameters: () => [
        this.props,
        () => this.i('model')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    }
  }

  /**
   * Returns WAI-ARIA grid attributes for the calendar root element.
   *
   * Возвращает атрибуты WAI-ARIA grid для корневого элемента календаря.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    const label = this.props.showDays !== false
      ? this.i('date').monthLabel.value
      : this.i('text').calendar

    return {
      ...AriaStaticInclude.role('grid'),
      ...AriaStaticInclude.label(label),
      ...(this.props.range ? AriaStaticInclude.multiselectable(true) : {}),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly),
      ...this.i('enabled').aria
    }
  }

  /**
   * Returns attribute bindings for the calendar root element.
   *
   * Возвращает привязки атрибутов для корневого элемента календаря.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Resolves which ISO date currently owns roving tabindex without forcing control instantiation.
   *
   * Определяет дату ISO с активным roving tabindex без принудительного создания контроллера фокуса.
   * @returns active ISO date string or undefined / активная строка даты ISO или undefined
   */
  getActiveFocusedDate(): CalendarDateString | undefined {
    const controlledFocus = this.getValidFocusedDate()

    if (controlledFocus) {
      return controlledFocus
    }

    const gridHelper = this.i('grid')
    const selectionHelper = this.i('selection')

    for (const date of selectionHelper.normalizedDates.value) {
      const day = gridHelper.getDay(date)

      if (day && !day.disabled) {
        return date
      }
    }

    const today = this.i('date').todayDate.value

    if (today) {
      const todayDay = gridHelper.getDay(today)

      if (todayDay && !todayDay.disabled) {
        return today
      }
    }

    return gridHelper.getFirstSelectableDay()?.value
  }

  /**
   * Combines static day metadata with selection, hover preview, and focus states.
   *
   * Объединяет статические метаданные дня с состояниями выбора, предпросмотра наведения и фокуса.
   * @param item static day item metadata / статические метаданные дня
   * @returns enriched day view object / расширенный объект представления дня
   */
  getDayView(item: CalendarDayItem): CalendarDayView {
    const selectionHelper = this.i('selection')
    const hoverRange = this.callInstance('hover', hoverItem => hoverItem.hoverRange.value)
    const focusedDate = this.getValidFocusedDate()

    const inHoverRange = Boolean(
      hoverRange
      && item.value >= hoverRange[0]
      && item.value <= hoverRange[1]
    )

    return {
      ...item,
      selected: selectionHelper.isSelected(item.value),
      rangeStart: selectionHelper.isRangeStart(item.value),
      rangeEnd: selectionHelper.isRangeEnd(item.value),
      inRange: selectionHelper.isInRange(item.value),
      inHoverRange,
      hoverStart: hoverRange?.[0] === item.value,
      hoverEnd: hoverRange?.[1] === item.value,
      focused: focusedDate === item.value
    }
  }

  /**
   * Computes roving tabindex for a day button element.
   *
   * Вычисляет roving tabindex для элемента кнопки дня.
   * @param item day metadata item / объект метаданных дня
   * @returns 0 for the active day button, otherwise -1 / 0 для активной кнопки дня, иначе -1
   */
  getDayTabIndex(item: CalendarDayItem): number {
    if (this.i('enabled').isDisabled || item.disabled) {
      return -1
    }

    return item.value === this.getActiveFocusedDate() ? 0 : -1
  }

  /**
   * Builds per-day attributes and event handlers passed to CalendarItemInclude.
   *
   * Формирует индивидуальные атрибуты и обработчики событий для CalendarItemInclude.
   * @param dayView full day view metadata / полные метаданные представления дня
   * @returns bindings for CalendarItem / привязки для CalendarItem
   */
  getItemBinds(dayView: CalendarDayView): Partial<ConstrBind<CalendarItemProps>> {
    const hideOutside = this.props.showOutsideDays === false
    const isHidden = dayView.outside && hideOutside
    const isDisabled = this.i('enabled').isDisabled || dayView.disabled

    return {
      hidden: isHidden,
      disabled: isDisabled,
      tabindex: this.getDayTabIndex(dayView),
      edgeStart: dayView.weekStart || (hideOutside && dayView.monthStart),
      edgeEnd: dayView.weekEnd || (hideOutside && dayView.monthEnd),
      onSelect: () => this.onDayClick(dayView),
      onHover: () => this.onDayMouseenter(dayView),
      onFocus: () => this.onDayFocus(dayView)
    }
  }

  /**
   * Delegates day button click handling to the lazy CalendarEvent manager.
   *
   * Делегирует обработку клика по кнопке дня ленивому менеджеру CalendarEvent.
   * @param item clicked day metadata / метаданные нажатого дня
   */
  readonly onDayClick = (item: CalendarDayItem): void => {
    this.i('event').onDayClick(item)
  }

  /**
   * Delegates pointer enter handling on a day cell to the lazy CalendarEvent manager when in range mode.
   *
   * Делегирует обработку наведения указателя на ячейку дня ленивому менеджеру CalendarEvent в режиме диапазона.
   * @param item hovered day metadata / метаданные дня под курсором
   */
  readonly onDayMouseenter = (item: CalendarDayItem): void => {
    if (this.props.range) {
      this.i('event').onDayMouseenter(item)
    }
  }

  /**
   * Delegates pointer leave handling on the calendar body when hover preview is active.
   *
   * Делегирует обработку выхода указателя из тела календаря при активном предпросмотре наведения.
   */
  readonly onBodyMouseleave = (): void => {
    if (this.hasInstance('hover')) {
      this.i('event').onBodyMouseleave()
    }
  }

  /**
   * Delegates focus handling on a day button to the lazy CalendarEvent manager.
   *
   * Делегирует обработку получения фокуса кнопкой дня ленивому менеджеру CalendarEvent.
   * @param item focused day metadata / метаданные сфокусированного дня
   */
  readonly onDayFocus = (item: CalendarDayItem): void => {
    this.i('event').onDayFocus(item)
  }

  /**
   * Delegates keydown navigation handling to the lazy CalendarEvent manager.
   *
   * Делегирует обработку клавиатурной навигации ленивому менеджеру CalendarEvent.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    this.i('event').onKeydown(event)
  }

  /**
   * Returns the reactive focused date if enabled and valid within the active grid.
   *
   * Возвращает реактивную дату фокуса, если календарь активен и дата допустима в текущей сетке.
   * @returns focused ISO date string or undefined / сфокусированная строка даты ISO или undefined
   */
  protected getValidFocusedDate(): CalendarDateString | undefined {
    if (this.i('enabled').isDisabled) {
      return undefined
    }

    const candidate = this.focusedDateState.value

    if (!candidate) {
      return undefined
    }

    const day = this.i('grid').getDay(candidate)

    if (!day || day.disabled) {
      return undefined
    }

    return candidate
  }
}
