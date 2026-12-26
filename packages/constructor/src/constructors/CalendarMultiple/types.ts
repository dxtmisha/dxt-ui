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
import type { CalendarWeekdaysComponentInclude } from '../CalendarWeekdays'
import type { MotionAxisComponentInclude } from '../MotionAxis'
import type { MotionScrollComponentInclude } from '../MotionScroll'
import type {
  CalendarMultipleMonthItem,
  CalendarMultipleResolvedLayout
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarMultipleComponents = ButtonComponentInclude
  & CalendarComponentInclude
  & CalendarWeekdaysComponentInclude
  & MotionAxisComponentInclude
  & MotionScrollComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarMultipleEmits = ModelEmits<CalendarValue> & {
  /** Emitted when a date is selected / Генерируется при выборе даты */
  'select': [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value changes / Генерируется при изменении значения */
  'input': [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when the value is committed / Генерируется при подтверждении значения */
  'change': [event: CalendarDayEvent, value: CalendarValue]
  /** Emitted when hovered date changes in range mode / Генерируется при изменении даты наведения */
  'hover': [event: CalendarDayEvent, date: CalendarDateString | undefined]
  /** Emitted to update viewDate binding / Генерируется для обновления привязки viewDate */
  'update:viewDate': [viewDate: CalendarDateString]
  /** Emitted when the resolved responsive layout switches / Генерируется при смене вычисленной раскладки */
  'layoutChange': [layout: CalendarMultipleResolvedLayout]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface CalendarMultipleExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the current selected value / Возвращает текущее выбранное значение */
  getValue(): CalendarValue
  /** Sets the selected value / Устанавливает выбранное значение */
  setValue(value?: CalendarValue): void
  /** Clears the selection / Очищает выбор */
  clear(): void
  /** Returns the base displayed month date (YYYY-MM-01) / Возвращает базовую дату отображаемого месяца (YYYY-MM-01) */
  getViewDate(): CalendarDateString
  /** Updates the base displayed month date / Обновляет базовую дату отображаемого месяца */
  setViewDate(date: CalendarDateString): void
  /** Shifts backward by one month / Смещает отображение на один месяц назад */
  previousMonth(): void
  /** Shifts forward by one month / Смещает отображение на один месяц вперёд */
  nextMonth(): void
  /** Returns the active resolved layout mode / Возвращает активный вычисленный режим раскладки */
  getResolvedLayout(): CalendarMultipleResolvedLayout
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarMultipleSlots {
  /** Custom month title heading slot / Пользовательский слот заголовка месяца */
  monthTitle?(props: CalendarMultipleMonthItem): any
  /** Custom weekday header cell slot / Пользовательский слот ячейки дня недели */
  weekday?(props: CalendarWeekdaySlot): any
  /** Custom day cell content slot / Пользовательский слот содержимого ячейки дня */
  day?(props: CalendarDaySlot): any
  /** Extra content slot inside each day cell / Дополнительный слот внутри ячейки дня */
  dayExtra?(props: CalendarDaySlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarMultipleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  controls: string
  months: string
  month: string
  monthTitle: string
  weekdays: string
  scroll: string
  body: string
  // :classes [!] System label / Системная метка
}
