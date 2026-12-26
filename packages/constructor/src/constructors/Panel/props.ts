/** Panel design token properties / Свойства дизайн-токенов Panel */
type PanelPropsToken = {
  // :type [!] System label / Системная метка
  divider?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Panel component / Базовые свойства компонента Panel */
export type PanelPropsBasic = {
  /** HTML tag name for the root element / Имя HTML-тега для корневого элемента */
  tag?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type PanelProps = PanelPropsBasic & PanelPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsPanel = {
  tag: 'div',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
