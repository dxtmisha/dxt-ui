import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmits } from '../../types/modelTypes'
import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { BarsComponentInclude, BarsEmitsInclude } from '../Bars'
import type { ButtonComponentInclude } from '../Button'
import type {
  CalendarDayEvent,
  CalendarDaySlot,
  CalendarValue,
  CalendarWeekdaySlot
} from '../Calendar'
import type { CalendarMultipleComponentInclude } from '../CalendarMultiple'
import type { CalendarSelectComponentInclude } from '../CalendarSelect'
import type { InputComponentInclude } from '../Input'
import type { MotionAxisComponentInclude } from '../MotionAxis'
import type { DatePickerDisplayView, DatePickerMode } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type DatePickerComponents = ActionsComponentInclude
  & BarsComponentInclude
  & ButtonComponentInclude
  & CalendarMultipleComponentInclude
  & CalendarSelectComponentInclude
  & InputComponentInclude
  & MotionAxisComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type DatePickerEmits = ModelEmits<CalendarValue>
  & ActionsEmitsInclude
  & BarsEmitsInclude
  & {
    /** Emitted when a date is selected / Генерируется при выборе даты */
    select: [event: CalendarDayEvent, value: CalendarValue]
    /** Emitted when draft or committed value updates / Генерируется при изменении значения */
    input: [event: CalendarDayEvent, value: CalendarValue]
    /** Emitted when selection is committed / Генерируется при подтверждении выбора */
    change: [event: CalendarDayEvent, value: CalendarValue]
    /** Emitted when user confirms selection / Генерируется при нажатии подтверждения */
    confirm: [value: CalendarValue]
    /** Emitted when user cancels selection / Генерируется при отмене выбора */
    cancel: []
    /** Emitted when mode switches between calendar and input / Генерируется при переключении режима */
    modeChange: [mode: DatePickerMode]
  }

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface DatePickerExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns committed selected value / Возвращает подтверждённое значение */
  getValue(): CalendarValue
  /** Returns current draft value / Возвращает текущее черновое значение */
  getDraftValue(): CalendarValue
  /** Sets both draft and committed value / Устанавливает черновое и подтверждённое значение */
  setValue(value?: CalendarValue): void
  /** Clears draft selection / Очищает черновой выбор */
  clear(): void
  /** Commits draft value and emits confirm / Подтверждает черновой выбор и отправляет confirm */
  confirm(): void
  /** Reverts draft value to committed value and emits cancel / Сбрасывает черновик и отправляет cancel */
  cancel(): void
  /** Sets interaction mode explicitly / Явно задаёт режим взаимодействия */
  setMode(mode: DatePickerMode): void
  /** Toggles between calendar and input modes / Переключает между режимами calendar и input */
  toggleMode(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface DatePickerSlots {
  /** Custom summary header slot / Пользовательский слот заголовка */
  header?(props: DatePickerDisplayView): any
  /** Custom footer slot replacing default action buttons / Пользовательский слот подвала */
  footer?(props: { confirm: () => void, cancel: () => void, isValid: boolean }): any
  /** Custom weekday header cell slot / Пользовательский слот ячейки дня недели */
  weekday?(props: CalendarWeekdaySlot): any
  /** Custom day cell content slot / Пользовательский слот содержимого дня */
  day?(props: CalendarDaySlot): any
  /** Extra content slot inside each day cell / Дополнительный слот внутри ячейки дня */
  dayExtra?(props: CalendarDaySlot): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type DatePickerClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  bars: string
  header: string
  headerInfo: string
  headerTitle: string
  headerValue: string
  headerPlaceholder: string
  headerSeparator: string
  headerAction: string
  body: string
  calendar: string
  inputs: string
  input: string
  actions: string
  // :classes [!] System label / Системная метка
}
