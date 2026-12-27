import { type SnippetPropsBasic, defaultsSnippet } from '@dxtmisha/constructor/Snippet'
import type { ButtonProps } from '../Button'
import type { IconProps } from '../Icon'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  code?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type SnippetProps = SnippetPropsBasic<
  IconProps,
  ButtonProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsSnippet,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
