import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmits } from '../../types/modelTypes'
import type { ClockPeriodComponentInclude } from '../ClockPeriod/basicTypes'
import type { TimePickerParts, TimePickerView } from '../TimePicker/basicTypes'
import type { ClockInputEmitsInclude } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ClockInputComponents = ClockPeriodComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ClockInputEmits = ModelEmits<string> & ClockInputEmitsInclude

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface ClockInputExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the value, when the hour is chosen / Возвращает значение, если выбран час */
  getValue(): string | undefined
  /** Returns the chosen units / Возвращает заданные единицы */
  getParts(): Partial<TimePickerParts>
  /** Checks that the typed text is correct / Проверяет корректность набранного текста */
  isValid(): boolean
  /** Drops the typed text and restores the model value / Сбрасывает набранный текст и восстанавливает значение модели */
  reset(): void
  /** Focuses a unit, the edited one by default / Переводит фокус на единицу, по умолчанию на редактируемую */
  focus(view?: TimePickerView): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ClockInputSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ClockInputClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  field: string
  segment: string
  caption: string
  separator: string
  // :classes [!] System label / Системная метка
}
