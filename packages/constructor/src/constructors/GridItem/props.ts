/**
 * Type describing token properties.
 *
 * Тип, описывающий токен-свойства.
 */
type GridItemPropsToken = {
  // :type [!] System label / Системная метка
  base?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12'
  align?: 'center' | 'top' | 'bottom' | 'stretch' | 'baseline' | 'start' | 'end'
  // :type [!] System label / Системная метка
}

/**
 * Basic properties for GridItem /
 * Базовые свойства для GridItem
 */
export type GridItemPropsBasic = {
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type GridItemProps = GridItemPropsBasic & GridItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsGridItem = {
  base: '1',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
