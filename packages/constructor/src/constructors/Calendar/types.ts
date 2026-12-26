import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmits } from '../../types/modelTypes'
import type { CalendarItemComponentInclude } from '../CalendarItem'
import type { CalendarWeekdaysComponentInclude } from '../CalendarWeekdays'
import type {
  CalendarDateString,
  CalendarDayEvent,
  CalendarDaySlot,
  CalendarNavigateEvent,
  CalendarValue,
  CalendarWeekdaySlot
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarComponents = CalendarItemComponentInclude
  & CalendarWeekdaysComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarEmits = ModelEmits<CalendarValue> & {
  /** Emitted when a date is selected / Генерируется при выборе даты */
  select: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value changes from user interaction / Генерируется при изменении значения пользователем */
  input: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value is committed / Генерируется при подтверждении значения */
  change: [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the hovered date changes in range mode / Генерируется при изменении даты наведения в режиме диапазона */
  hover: [event: CalendarDayEvent, date: CalendarDateString | undefined]
  /** Emitted when keyboard navigation requests another month / Генерируется при запросе перехода на другой месяц с клавиатуры */
  navigate: [event: CalendarNavigateEvent]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface CalendarExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the current selected value / Возвращает текущее выбранное значение */
  getValue(): CalendarValue
  /** Sets the selected value / Устанавливает выбранное значение */
  setValue(value?: CalendarValue): void
  /** Clears the current selection / Очищает текущий выбор */
  clear(): void
  /** Selects the specified date programmatically / Программно выбирает указанную дату */
  selectDate(date: CalendarDateString): void
  /** Sets or clears the hovered date preview / Устанавливает или очищает дату предпросмотра при наведении */
  setHoveredDate(date?: CalendarDateString): void
  /** Moves keyboard focus to the specified date or active date / Перемещает фокус клавиатуры на указанную или активную дату */
  focusDate(date?: CalendarDateString): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarSlots {
  /** Custom weekday header cell slot / Пользовательский слот ячейки заголовка дня недели */
  weekday?(props: CalendarWeekdaySlot): any
  /** Custom day cell content slot / Пользовательский слот содержимого ячейки дня */
  day?(props: CalendarDaySlot): any
  /** Extra content slot rendered inside the day cell / Дополнительный слот содержимого внутри ячейки дня */
  dayExtra?(props: CalendarDaySlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  weekdays: string
  body: string
  week: string
  item: string
  // :classes [!] System label / Системная метка
}
