import { isFilled } from '@dxtmisha/functional'

import type { ChatQuoteItem } from './basicTypes'
import type { ChatQuoteProps } from './props'

/**
 * Helper class for normalizing quote metadata and applying optional character truncation.
 *
 * Вспомогательный класс для нормализации метаданных цитаты и необязательного усечения текста по длине.
 */
export class ChatQuoteText {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChatQuoteProps>
  ) {
  }

  /**
   * Checks whether the quote author is provided.
   *
   * Проверяет, задан ли автор цитаты.
   * @returns true if author is filled / true, если автор указан
   */
  hasAuthor(): boolean {
    return isFilled(this.props.author)
  }

  /**
   * Checks whether the quote text is filled.
   *
   * Проверяет, заполнен ли текст цитаты.
   * @returns true if text is filled / true, если текст заполнен
   */
  hasText(): boolean {
    return isFilled(this.props.text)
  }

  /**
   * Returns display text truncated to maxLength when configured.
   *
   * Возвращает отображаемый текст, усечённый до maxLength при его наличии.
   * @returns formatted text string / отформатированная строка текста
   */
  getDisplayText(): string {
    const rawText = (this.props.text ?? '').trim()
    const maxLength = this.props.maxLength

    if (
      typeof maxLength === 'number'
      && Number.isFinite(maxLength)
      && maxLength > 0
    ) {
      const characters = Array.from(rawText)
      const limit = Math.floor(maxLength)

      if (characters.length > limit) {
        return `${characters.slice(0, limit).join('').trimEnd()}…`
      }
    }

    return rawText
  }

  /**
   * Builds a normalized ChatQuoteItem payload from current props.
   *
   * Формирует нормализованный объект ChatQuoteItem из текущих свойств.
   * @returns quote item / объект цитаты
   */
  getItem(): ChatQuoteItem {
    const item: ChatQuoteItem = {
      text: this.props.text ?? ''
    }

    if (isFilled(this.props.id)) {
      item.id = this.props.id
    }

    if (isFilled(this.props.author)) {
      item.author = this.props.author
    }

    if (isFilled(this.props.messageId)) {
      item.messageId = this.props.messageId
    }

    return item
  }
}
