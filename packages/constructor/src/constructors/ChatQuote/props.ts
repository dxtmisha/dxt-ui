import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconPropsBasic, IconPropsInclude, IconValue } from '../Icon'
import type { SkeletonPropsInclude } from '../Skeleton'

import type {
  TextQuotePropsInclude,
  TextRemoveQuotePropsInclude
} from '../../types/textTypes'

/** ChatQuote design token properties / Свойства дизайн-токенов ChatQuote */
type ChatQuotePropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  inline?: boolean
  clickable?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChatQuote component / Базовые свойства компонента ChatQuote */
export type ChatQuotePropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = ButtonPropsInclude<Button>
  & IconPropsInclude<Icon>
  & SkeletonPropsInclude
  & TextQuotePropsInclude
  & TextRemoveQuotePropsInclude
  & {
    // Value
    /** Optional unique identifier of the quote / Необязательный уникальный идентификатор цитаты */
    id?: string
    /** Optional source message identifier for jump navigation / Необязательный идентификатор исходного сообщения для перехода */
    messageId?: string
    /** Optional author name of the quoted message / Необязательное имя автора цитируемого сообщения */
    author?: string
    /** Quoted text content / Текст цитаты */
    text?: string
    /** Maximum visible characters before ellipsis truncation / Максимальное число видимых символов до усечения многоточием */
    maxLength?: number

    // Behavior
    /** Whether the remove button is displayed / Отображать ли кнопку удаления цитаты */
    removable?: boolean

    // Icons
    /** Quote marker icon / Иконка маркера цитаты */
    iconQuote?: IconValue<Icon>
    /** Remove button icon / Иконка кнопки удаления */
    iconRemove?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChatQuoteProps = ChatQuotePropsBasic & ChatQuotePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChatQuote = {
  iconQuote: 'format_quote',
  iconRemove: 'close',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
