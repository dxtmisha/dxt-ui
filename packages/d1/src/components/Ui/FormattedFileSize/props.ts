import { type FormattedFileSizePropsBasic, defaultsFormattedFileSize } from '@dxtmisha/constructor/FormattedFileSize'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type FormattedFileSizeProps = FormattedFileSizePropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFormattedFileSize,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
