import type { ConstrEmit } from '@dxtmisha/functional'

import type { ChatComposerValue } from './ChatComposerValue'
import type { ChatComposerProps } from './props'
import type { ChatComposerEmits } from './types'

/**
 * Keyboard handler for ChatComposer supporting Enter-to-send (respecting IME composition and Shift+Enter)
 * and Backspace-to-remove-last-quote at caret position 0.
 *
 * Обработчик клавиатуры для ChatComposer: отправка по Enter (с учётом IME и Shift+Enter)
 * и удаление последней цитаты по Backspace в позиции каретки 0.
 */
export class ChatComposerKeyboard {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param value value controller getter / геттер контроллера значения
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatComposerProps>,
    protected readonly value: () => ChatComposerValue,
    protected readonly emits?: ConstrEmit<ChatComposerEmits>
  ) {
  }

  /**
   * Handles keydown events on the textarea input.
   *
   * Обрабатывает события keydown в поле ввода textarea.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (this.props.disabled || this.props.readonly || event.isComposing) {
      return
    }

    if (
      event.key === 'Enter'
      && !event.shiftKey
      && !event.altKey
      && !event.ctrlKey
      && !event.metaKey
      && this.props.submitOnEnter !== false
    ) {
      event.preventDefault()

      if (!this.props.streaming) {
        this.value().submit()
      }

      return
    }

    if (
      event.key === 'Backspace'
      && !event.repeat
      && !event.altKey
      && !event.ctrlKey
      && !event.metaKey
      && this.props.removeQuoteOnBackspace !== false
    ) {
      const quotes = this.props.quotes ?? []
      const target = event.target as HTMLTextAreaElement | null

      if (
        quotes.length > 0
        && target?.selectionStart === 0
        && target?.selectionEnd === 0
      ) {
        const lastIndex = quotes.length - 1
        const lastQuote = quotes[lastIndex]

        if (lastQuote) {
          event.preventDefault()
          this.emits?.('removeQuote', lastQuote, lastIndex)
        }
      }
    }
  }
}
