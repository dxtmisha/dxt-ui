import { type ChatPropsBasic, defaultsChat } from '@dxtmisha/constructor/Chat'

import type { BadgeProps } from '../Badge'
import type { ButtonProps } from '../Button'
import type { ChatComposerProps } from '../ChatComposer'
import type { ChatMessageProps } from '../ChatMessage'
import type { IconProps } from '../Icon'
import type { ScrollbarProps } from '../Scrollbar'

export const propsValues = {
  // :values [!] System label / Системная метка
  layout: ['bubbles', 'feed'],
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  layout?: 'bubbles' | 'feed'
  compact?: boolean
  bordered?: boolean
  fullHeight?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChatProps = ChatPropsBasic<
  IconProps,
  ButtonProps,
  BadgeProps,
  ScrollbarProps,
  ChatMessageProps,
  ChatComposerProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChat,
  ...{
    // :default [!] System label / Системная метка
    layout: 'bubbles',
    bordered: true
    // :default [!] System label / Системная метка
  }
}
