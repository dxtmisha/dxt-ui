import type { BlockProps } from '../Block'

/** Token properties for PageArea / Токен-свойства для PageArea */
type PageAreaPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Layout properties forwarded to the selected component / Свойства макета, передаваемые выбранному компоненту */
export type PageAreaPropsBasic = BlockProps

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type PageAreaProps = PageAreaPropsBasic & PageAreaPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsPageArea = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
