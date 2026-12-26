import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { TextNavigationPropsInclude } from '../../types/textTypes'

/** Sidebar design token properties / Свойства дизайн-токенов Sidebar */
type SidebarPropsToken = {
  // :type [!] System label / Системная метка
  side?: 'left' | 'right'
  adaptive?: 'staticAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Sidebar component / Базовые свойства компонента Sidebar */
export type SidebarPropsBasic = AriaLabelPropsInclude & TextNavigationPropsInclude & {
  /** Whether the panel is open / Открыта ли панель */
  open?: boolean
  /** Model of the open property / Модель свойства open */
  modelOpen?: boolean
  /** HTML tag of the panel / HTML-тег панели */
  tag?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SidebarProps = SidebarPropsBasic & SidebarPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSidebar = {
  ...{
    // :default [!] System label / Системная метка
    side: 'left'
    // :default [!] System label / Системная метка
  }
}
