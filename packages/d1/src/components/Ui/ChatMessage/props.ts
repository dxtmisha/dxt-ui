import { type ChatMessagePropsBasic, defaultsChatMessage } from '@dxtmisha/constructor/ChatMessage'

import type { AvatarProps } from '../Avatar'
import type { BadgeProps } from '../Badge'
import type { ButtonProps } from '../Button'
import type { ChatChoicesProps } from '../ChatChoices'
import type { ChatQuoteProps } from '../ChatQuote'
import type { IconProps } from '../Icon'
import type { InputFileItemProps } from '../InputFileItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  role: ['user', 'assistant', 'operator', 'system'],
  align: ['incoming', 'outgoing', 'center'],
  layout: ['bubbles', 'feed'],
  status: ['sending', 'sent', 'delivered', 'read', 'thinking', 'streaming', 'error'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  role?: 'user' | 'assistant' | 'operator' | 'system'
  align?: 'incoming' | 'outgoing' | 'center'
  layout?: 'bubbles' | 'feed'
  status?: 'sending' | 'sent' | 'delivered' | 'read' | 'thinking' | 'streaming' | 'error'
  grouped?: boolean
  highlighted?: boolean
  selected?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChatMessageProps = ChatMessagePropsBasic<
  IconProps,
  ButtonProps,
  AvatarProps,
  BadgeProps,
  ChatQuoteProps,
  ChatChoicesProps,
  InputFileItemProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChatMessage,
  ...{
    // :default [!] System label / Системная метка
    role: 'assistant',
    layout: 'bubbles'
    // :default [!] System label / Системная метка
  }
}
