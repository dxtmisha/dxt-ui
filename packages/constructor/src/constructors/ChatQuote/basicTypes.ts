import type { ConstrBind } from '@dxtmisha/functional'

import type { ChatQuotePropsBasic } from './props'

/**
 * Data representing a single quoted message or excerpt.
 *
 * Данные, представляющие одну цитируемую реплику или фрагмент текста.
 */
export interface ChatQuoteItem {
  /** Optional unique identifier of the quote / Необязательный уникальный идентификатор цитаты */
  id?: string
  /** Quoted text content / Текст цитаты */
  text: string
  /** Optional author of the quoted message / Необязательный автор цитируемого сообщения */
  author?: string
  /** Optional identifier of the source message for jump-to-message navigation / Необязательный идентификатор исходного сообщения для перехода */
  messageId?: string
  /** Optional custom icon for inline mention or file reference chips / Необязательная иконка для строчного чипа упоминания или файла */
  icon?: string
}

/**
 * Scoped data exposed to ChatQuote slots.
 *
 * Данные, передаваемые в слоты ChatQuote.
 */
export interface ChatQuoteSlotData {
  /** Normalized quote item / Нормализованный объект цитаты */
  item: ChatQuoteItem
  /** Displayed (possibly truncated) text / Отображаемый (возможно усечённый) текст */
  displayText: string
  /** Whether inline compact mode is active / Активен ли компактный строчный режим */
  inline: boolean
}

/**
 * Dependency registration type for parent components embedding ChatQuote.
 *
 * Тип регистрации зависимости для родительских компонентов, встраивающих ChatQuote.
 */
export type ChatQuoteComponentInclude = {
  /** ChatQuote component configuration / Конфигурация компонента ChatQuote */
  chatQuote?: object
}

/**
 * Props for embedding ChatQuote attributes inside another component.
 *
 * Свойства для встраивания атрибутов ChatQuote в другой компонент.
 */
export type ChatQuotePropsInclude<
  Quote extends ChatQuotePropsBasic = ChatQuotePropsBasic
> = {
  /** Bound attributes passed directly to ChatQuote / Атрибуты, передаваемые напрямую в ChatQuote */
  chatQuoteAttrs?: ConstrBind<Quote>
}
