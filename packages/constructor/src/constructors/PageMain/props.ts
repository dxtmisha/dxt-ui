import type { AreaPropsInclude } from '../../types/areaTypes'

/** PageMain design token properties / Свойства дизайн-токенов PageMain */
type PageMainPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the PageMain component / Базовые свойства компонента PageMain */
export type PageMainPropsBasic = AreaPropsInclude & {
  /** HTML tag for the root element (defaults to `'main'`) / HTML-тег корневого элемента (по умолчанию `'main'`) */
  tag?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type PageMainProps = PageMainPropsBasic & PageMainPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsPageMain: PageMainProps = {
  area: 'page',
  tag: 'main',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
