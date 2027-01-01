import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { ChipComponentInclude } from '../Chip'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatReactionsComponents = ButtonComponentInclude & ChipComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatReactionsEmits = {
  /** A reaction was toggled; 'selected' is the requested new state / Реакция переключена; 'selected' — запрошенное новое состояние */
  select: [value: string, selected: boolean]
  /** The add button was pressed / Нажата кнопка добавления */
  add: [event: MouseEvent]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatReactionsExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatReactionsSlots {
  /** Content after the reactions, for example an emoji picker trigger / Содержимое после реакций, например кнопка выбора эмодзи */
  default?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatReactionsClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  add: string
  // :classes [!] System label / Системная метка
}
