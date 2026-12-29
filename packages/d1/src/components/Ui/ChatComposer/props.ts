import { type ChatComposerPropsBasic, defaultsChatComposer } from '@dxtmisha/constructor/ChatComposer'

import type { ButtonProps } from '../Button'
import type { ChatQuoteProps } from '../ChatQuote'
import type { IconProps } from '../Icon'
import type { InputFileItemProps } from '../InputFileItem'
import type { TextareaAutosizeProps } from '../TextareaAutosize'

export const propsValues = {
  // :values [!] System label / Системная метка
  palette: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  quoteInline?: boolean
  streaming?: boolean
  readonly?: boolean
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type ChatComposerProps = ChatComposerPropsBasic<
  IconProps,
  ButtonProps,
  ChatQuoteProps,
  InputFileItemProps,
  TextareaAutosizeProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsChatComposer,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
