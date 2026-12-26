import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmits } from '../../types/modelTypes'
import type { ButtonComponentInclude } from '../Button'
import type {
  CalendarComponentInclude,
  CalendarDateString,
  CalendarDayEvent,
  CalendarDaySlot,
  CalendarValue,
  CalendarWeekdaySlot
} from '../Calendar'
import type { MotionAxisComponentInclude } from '../MotionAxis'
import type { ScrollbarComponentInclude } from '../Scrollbar'
import type { CalendarSelectViewEvent, CalendarSelectViewMode } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarSelectComponents = ButtonComponentInclude
  & CalendarComponentInclude
  & MotionAxisComponentInclude
  & ScrollbarComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarSelectEmits = ModelEmits<CalendarValue> & {
  /** Emitted when a date is selected / Генерируется при выборе даты */
  'select': [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value changes from interaction / Генерируется при изменении значения пользователем */
  'input': [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value is committed / Генерируется при подтверждении значения */
  'change': [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the hovered date changes in range mode / Генерируется при изменении даты наведения */
  'hover': [event: CalendarDayEvent, date: CalendarDateString | undefined]
  /** Emitted to update viewDate binding / Генерируется для обновления привязки viewDate */
  'update:viewDate': [viewDate: CalendarDateString]
  /** Emitted to update viewMode binding / Генерируется для обновления привязки viewMode */
  'update:viewMode': [viewMode: CalendarSelectViewMode]
  /** Emitted when viewed month, year, or mode changes / Генерируется при смене месяца, года или режима */
  'viewChange': [event: CalendarSelectViewEvent]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface CalendarSelectExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the current selected value / Возвращает текущее выбранное значение */
  getValue(): CalendarValue
  /** Sets the selected value / Устанавливает выбранное значение */
  setValue(value?: CalendarValue): void
  /** Clears the current selection / Очищает текущий выбор */
  clear(): void
  /** Returns the active viewed date (YYYY-MM-01) / Возвращает активную дату просмотра (YYYY-MM-01) */
  getViewDate(): CalendarDateString
  /** Sets the active viewed date / Устанавливает активную дату просмотра */
  setViewDate(date: CalendarDateString): void
  /** Returns the active view mode / Возвращает активный режим отображения */
  getViewMode(): CalendarSelectViewMode
  /** Sets the active view mode / Устанавливает активный режим отображения */
  setViewMode(mode: CalendarSelectViewMode): void
  /** Navigates to the previous month / Переходит к предыдущему месяцу */
  previousMonth(): void
  /** Navigates to the next month / Переходит к следующему месяцу */
  nextMonth(): void
  /** Navigates to the current month / Переходит к текущему месяцу */
  goToToday(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarSelectSlots {
  /** Custom header slot overriding default month/year switcher and controls / Пользовательский слот заголовка */
  header?(props: CalendarSelectViewEvent): any
  /** Custom weekday header cell slot / Пользовательский слот ячейки дня недели */
  weekday?(props: CalendarWeekdaySlot): any
  /** Custom day cell content slot / Пользовательский слот содержимого ячейки дня */
  day?(props: CalendarDaySlot): any
  /** Extra content slot rendered inside each day cell / Дополнительный слот внутри ячейки дня */
  dayExtra?(props: CalendarDaySlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarSelectClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  title: string
  controls: string
  body: string
  period: string
  periodGrid: string
  periodItem: string
  // :classes [!] System label / Системная метка
}
