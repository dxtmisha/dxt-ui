import type { AreaPropsInclude } from '../../types/areaTypes'

/** Footer design token properties / Свойства дизайн-токенов Footer */
type FooterPropsToken = {
  // :type [!] System label / Системная метка
  align?: 'stretch' | 'start' | 'center' | 'end'
  divider?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Footer component / Базовые свойства компонента Footer */
export type FooterPropsBasic = AreaPropsInclude & {
  /** HTML tag for the root element (defaults to `'footer'`) / HTML-тег корневого элемента (по умолчанию `'footer'`) */
  tag?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type FooterProps = FooterPropsBasic & FooterPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsFooter = {
  area: 'footer',
  tag: 'footer',
  ...{
    // :default [!] System label / Системная метка
    align: 'stretch'
    // :default [!] System label / Системная метка
  }
}
