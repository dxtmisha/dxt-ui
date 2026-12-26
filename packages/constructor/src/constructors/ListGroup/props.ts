import type { RoleType } from '../../types/roleTypes'

/** Token properties for ListGroup / Токен-свойства для ListGroup */
type ListGroupPropsToken = {
  // :type [!] System label / Системная метка
  open?: boolean
  divider?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties for ListGroup / Базовые свойства для ListGroup */
export type ListGroupPropsBasic = {
  /** Whether the group is disabled / Отключена ли группа */
  disabled?: boolean
  /** Whether to show a divider/ Показывать ли разделитель */
  divider?: boolean
  /** ARIA role for the group head element / ARIA-роль для элемента заголовка группы */
  roleHead?: RoleType
  /** ARIA role for the group body element / ARIA-роль для элемента тела группы */
  roleBody?: RoleType
  /** HTML tag for the group body element / HTML-тег для элемента тела группы */
  tagBody?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ListGroupProps = ListGroupPropsBasic & ListGroupPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsListGroup = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
