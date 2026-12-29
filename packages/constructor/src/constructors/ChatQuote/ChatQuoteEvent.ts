import type { ConstrEmit } from '@dxtmisha/functional'

import type { ChatQuoteText } from './ChatQuoteText'
import type { ChatQuoteProps } from './props'
import type { ChatQuoteEmits } from './types'

/**
 * Event handler helper for ChatQuote click and remove actions.
 *
 * Помощник обработки событий клика и удаления для ChatQuote.
 */
export class ChatQuoteEvent {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param quoteText quote text helper getter / геттер помощника текста цитаты
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatQuoteProps>,
    protected readonly quoteText: () => ChatQuoteText,
    protected readonly emits?: ConstrEmit<ChatQuoteEmits>
  ) {
  }

  /**
   * Checks whether clicking the quote body should emit a click event.
   *
   * Проверяет, должен ли клик по телу цитаты вызывать событие click.
   * @returns true if clickable and enabled / true, если элемент кликабелен и активен
   */
  isClickable(): boolean {
    return Boolean(this.props.clickable) && !this.props.disabled
  }

  /**
   * Checks whether removing the quote is allowed.
   *
   * Проверяет, разрешено ли удаление цитаты.
   * @returns true if removable and enabled / true, если удаление разрешено и компонент активен
   */
  isRemovable(): boolean {
    return Boolean(this.props.removable) && !this.props.disabled
  }

  /**
   * Handles activation of the clickable quote body.
   *
   * Обрабатывает активацию кликабельного тела цитаты.
   */
  readonly onClick = (): void => {
    if (!this.isClickable()) {
      return
    }

    this.emits?.('click', this.quoteText().getItem())
  }

  /**
   * Handles removal button click while preventing parent click bubbling.
   *
   * Обрабатывает нажатие кнопки удаления, предотвращая всплытие клика.
   * @param event mouse event / событие мыши
   */
  readonly onRemove = (event?: MouseEvent): void => {
    event?.stopPropagation()

    if (!this.isRemovable()) {
      return
    }

    this.emits?.('remove', this.quoteText().getItem())
  }
}
