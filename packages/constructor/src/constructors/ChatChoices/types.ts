import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { IconComponentInclude } from '../Icon'

import type {
  ChatChoiceOption,
  ChatChoicesOptionSlotData,
  ChatChoicesSlotData,
  ChatChoicesValue
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ChatChoicesComponents = ButtonComponentInclude & IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ChatChoicesEmits = {
  /** Updates v-model selection / Обновляет выбранное значение v-model */
  'update:modelValue': [value: ChatChoicesValue]
  /** Emitted whenever an option is clicked or toggled / Вызывается при выборе или переключении варианта */
  'select': [option: ChatChoiceOption, value: ChatChoicesValue]
  /** Emitted when the answer is confirmed / Вызывается при подтверждении ответа */
  'submit': [value: ChatChoicesValue, options: ChatChoiceOption[]]
  /** Emitted when the user cancels in confirm mode / Вызывается при отмене в режиме confirm */
  'cancel': []
  /** Emitted when the user chooses to enter a custom answer / Вызывается при выборе ввода своего ответа */
  'custom': []
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ChatChoicesExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns currently selected option values / Возвращает текущие выбранные значения */
  getSelected(): string[]
  /** Clears current selection / Сбрасывает текущий выбор */
  reset(): void
  /** Submits current selection if valid / Отправляет текущий выбор, если он валиден */
  submit(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ChatChoicesSlots {
  /** Custom question header slot / Пользовательский слот заголовка вопроса */
  question?(props: ChatChoicesSlotData): any
  /** Custom option content slot / Пользовательский слот содержимого варианта */
  option?(props: ChatChoicesOptionSlotData): any
  /** Custom actions footer slot / Пользовательский слот подвала действий */
  actions?(props: ChatChoicesSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ChatChoicesClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  question: string
  description: string
  list: string
  option: string
  optionIcon: string
  optionContent: string
  optionLabel: string
  optionDescription: string
  actions: string
  custom: string
  // :classes [!] System label / Системная метка
}
