import type { ConstrBind } from '@dxtmisha/functional'

import type { ChatChoicesPropsBasic } from './props'

/**
 * Selection mode for ChatChoices.
 *
 * Режим выбора для ChatChoices.
 */
export type ChatChoicesMode = 'single' | 'multiple' | 'confirm'

/**
 * Value type representing single or multiple selected choice values.
 *
 * Тип значения, представляющий одиночный или множественный выбор вариантов.
 */
export type ChatChoicesValue = string | string[] | undefined

/**
 * Single selectable answer option presented by an AI assistant or operator.
 *
 * Один вариант готового ответа, предлагаемый ИИ-ассистентом или оператором.
 */
export interface ChatChoiceOption {
  /** Unique option value / Уникальное значение варианта */
  value: string
  /** Visible option label / Отображаемая подпись варианта */
  label: string
  /** Optional helper description under the label / Необязательное пояснение под подписью */
  description?: string
  /** Optional leading icon name / Необязательное имя иконки слева */
  icon?: string
  /** Whether this individual option is disabled / Отключён ли данный вариант */
  disabled?: boolean
  /** Marks the option as recommended / Отмечает вариант как рекомендуемый */
  recommended?: boolean
}

/**
 * Scoped data exposed to ChatChoices question and actions slots.
 *
 * Данные, передаваемые в слоты вопроса и действий ChatChoices.
 */
export interface ChatChoicesSlotData {
  /** Currently selected option values / Текущие выбранные значения */
  selected: string[]
  /** Currently selected option objects / Текущие выбранные объекты вариантов */
  selectedOptions: ChatChoiceOption[]
  /** Active selection mode / Активный режим выбора */
  mode: ChatChoicesMode
  /** Whether the prompt is resolved / Завершён ли выбор (историческое состояние) */
  resolved: boolean
  /** Whether the control is disabled / Отключён ли компонент */
  disabled: boolean
  /** Whether submission is currently available / Доступна ли отправка выбора */
  canSubmit: boolean
  /** Programmatically submits current selection / Программно подтверждает текущий выбор */
  submit: () => void
  /** Programmatically triggers cancel / Программно вызывает отмену */
  cancel: () => void
}

/**
 * Scoped data exposed to the custom option slot.
 *
 * Данные, передаваемые в пользовательский слот варианта ответа.
 */
export interface ChatChoicesOptionSlotData {
  /** Option item data / Данные варианта */
  option: ChatChoiceOption
  /** Option index in the list / Индекс варианта в списке */
  index: number
  /** Whether the option is currently selected / Выбран ли вариант в данный момент */
  selected: boolean
  /** Whether the option is disabled / Отключён ли вариант */
  disabled: boolean
  /** Whether the whole prompt is resolved / Завершён ли весь блок вопросов */
  resolved: boolean
  /** Toggles or selects this option / Переключает или выбирает этот вариант */
  select: () => void
}

/**
 * Dependency registration type for parent components embedding ChatChoices.
 *
 * Тип регистрации зависимости для родительских компонентов, встраивающих ChatChoices.
 */
export type ChatChoicesComponentInclude = {
  /** ChatChoices component configuration / Конфигурация компонента ChatChoices */
  chatChoices?: object
}

/**
 * Props for embedding ChatChoices attributes inside another component.
 *
 * Свойства для встраивания атрибутов ChatChoices в другой компонент.
 */
export type ChatChoicesPropsInclude<
  Choices extends ChatChoicesPropsBasic = ChatChoicesPropsBasic
> = {
  /** Bound attributes passed directly to ChatChoices / Атрибуты, передаваемые напрямую в ChatChoices */
  chatChoicesAttrs?: ConstrBind<Choices>
}
