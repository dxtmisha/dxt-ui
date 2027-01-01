import type { TextUnreadMessagesPropsInclude } from '../../types/textTypes'

/** ChatDivider design token properties / Свойства дизайн-токенов ChatDivider */
type ChatDividerPropsToken = {
  // :type [!] System label / Системная метка
  type?: 'date' | 'unread'
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatDivider component / Базовые свойства компонента ChatDivider */
export type ChatDividerPropsBasic = TextUnreadMessagesPropsInclude & {
  /** Text between the lines, for example a date / Текст между линиями, например дата */
  label?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatDividerProps = ChatDividerPropsBasic & ChatDividerPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatDivider = {
  ...{
    // :default [!] System label / Системная метка
    type: 'date'
    // :default [!] System label / Системная метка
  }
}
