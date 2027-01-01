import { type ChatReactionsPropsBasic, defaultsChatReactions } from '@dxtmisha/constructor/ChatReactions'

import type { ButtonProps } from '../Button'
import type { ChipProps } from '../Chip'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChatReactionsProps = ChatReactionsPropsBasic<
  IconProps,
  ButtonProps,
  ChipProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChatReactions,
  chipAttrs: {
    size: 'sm',
    roundedFull: true
  },
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
