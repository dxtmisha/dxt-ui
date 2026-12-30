import { type FormattedListPropsBasic, defaultsFormattedList } from '@dxtmisha/constructor/FormattedList'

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
export type FormattedListProps = FormattedListPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFormattedList,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
