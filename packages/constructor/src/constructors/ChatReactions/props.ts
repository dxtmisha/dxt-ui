import type { ConstrBind } from '@dxtmisha/functional'

import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { ChipPropsBasic } from '../Chip'
import type { IconPropsBasic, IconValue } from '../Icon'
import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { TextAddReactionPropsInclude } from '../../types/textTypes'

import type { ChatReactionItem } from './basicTypes'

/** ChatReactions design token properties / Свойства дизайн-токенов ChatReactions */
type ChatReactionsPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatReactions component / Базовые свойства компонента ChatReactions */
export type ChatReactionsPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Chip extends ChipPropsBasic = ChipPropsBasic
> = AriaLabelPropsInclude
  & ButtonPropsInclude<Button>
  & TextAddReactionPropsInclude
  & {
    /** Reactions with counters / Реакции со счётчиками */
    list?: readonly ChatReactionItem[]
    /** Shows the button that asks to add a reaction / Показывает кнопку добавления реакции */
    addable?: boolean
    /** Icon of the add button / Иконка кнопки добавления */
    iconAdd?: IconValue<Icon>
    /** Additional attributes for each Chip / Дополнительные атрибуты каждого Chip */
    chipAttrs?: ConstrBind<Chip>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatReactionsProps = ChatReactionsPropsBasic & ChatReactionsPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatReactions = {
  iconAdd: 'add_reaction',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
