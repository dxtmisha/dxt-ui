/** Plate design token properties / Свойства дизайн-токенов Plate */
type PlatePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the Plate component / Базовые свойства компонента Plate */
export type PlatePropsBasic = {
  /** HTML tag of the root element / HTML-тег корневого элемента */
  tag?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type PlateProps = PlatePropsBasic & PlatePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsPlate = {
  tag: 'div',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
