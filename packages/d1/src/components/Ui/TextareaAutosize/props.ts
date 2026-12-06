import { type TextareaAutosizePropsBasic, defaultsTextareaAutosize } from '@dxtmisha/constructor/TextareaAutosize'

export const propsValues = {
  // :values [!] System label / Системная метка
  height: ['xs', 'sm', 'md', 'lg', 'xl', 'auto']
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  autosize?: boolean
  height?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'auto'
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type TextareaAutosizeProps = TextareaAutosizePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsTextareaAutosize,
  ...{
    // :default [!] System label / Системная метка
    autosize: true,
    height: 'md'
    // :default [!] System label / Системная метка
  }
}
