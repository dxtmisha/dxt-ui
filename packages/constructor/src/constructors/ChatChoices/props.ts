import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconPropsBasic, IconPropsInclude, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type {
  TextCancelPropsInclude,
  TextConfirmPropsInclude,
  TextSelectItemPropsInclude
} from '../../types/textTypes'
import type { ChatChoiceOption, ChatChoicesValue } from './basicTypes'

/** ChatChoices design token properties / Свойства дизайн-токенов ChatChoices */
type ChatChoicesPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  mode?: 'single' | 'multiple' | 'confirm'
  resolved?: boolean
  compact?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatChoices component / Базовые свойства компонента ChatChoices */
export type ChatChoicesPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = ButtonPropsInclude<Button>
  & IconPropsInclude<Icon>
  & SkeletonPropsInclude
  & TextCancelPropsInclude
  & TextConfirmPropsInclude
  & TextSelectItemPropsInclude
  & {
    // Content
    /** Optional question heading displayed above options / Необязательный заголовок вопроса над вариантами */
    question?: string
    /** Optional supporting description under the question / Необязательное пояснение под вопросом */
    description?: string
    /** List of selectable answer options / Список доступных вариантов ответа */
    options?: ChatChoiceOption[]

    // Value
    /** Two-way bound selected value (v-model) / Двусторонне связанное выбранное значение (v-model) */
    modelValue?: ChatChoicesValue
    /** Initial or controlled selected value / Начальное или управляемое выбранное значение */
    value?: ChatChoicesValue

    // Behavior
    /** Whether clicking an option in single mode submits immediately / Отправлять ли выбор сразу по клику в режиме single */
    autoSubmit?: boolean
    /** Whether an extra button for typing a custom reply is displayed / Отображать ли кнопку для ввода своего ответа */
    allowCustom?: boolean
    /** Label for the custom reply button / Подпись кнопки своего ответа */
    customLabel?: string
    /** Custom label for the confirm action button / Пользовательская подпись кнопки подтверждения */
    confirmLabel?: string
    /** Custom label for the cancel action button / Пользовательская подпись кнопки отмены */
    cancelLabel?: string

    // Icons
    /** Icon shown on selected options for non-color selection cue / Иконка на выбранном варианте для нецветового обозначения выбора */
    iconSelected?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatChoicesProps = ChatChoicesPropsBasic & ChatChoicesPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatChoices: ChatChoicesProps = {
  autoSubmit: true,
  iconSelected: 'check',
  ...{
    // :default [!] System label / Системная метка
    mode: 'single'
    // :default [!] System label / Системная метка
  }
}
