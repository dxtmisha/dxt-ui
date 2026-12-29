import { type ConstrEmit, isFilled } from '@dxtmisha/functional'

import type { TextInclude } from '../../classes/TextInclude'
import type { ChatMessageCopy } from './ChatMessageCopy'
import type {
  ChatMessageActionDescriptor,
  ChatMessageFeedback
} from './basicTypes'
import type { ChatMessageProps } from './props'
import type { ChatMessageEmits } from './types'

/**
 * Coordinates message action buttons (copy, quote/reply, regenerate, like/dislike, edit, retry).
 *
 * Координирует кнопки действий сообщения (копирование, цитирование/ответ, регенерация, лайк/дизлайк, правка, повтор).
 */
export class ChatMessageActions {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param copy copy helper getter / геттер помощника копирования
   * @param text text localization getter / геттер локализации текста
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatMessageProps>,
    protected readonly copy: () => ChatMessageCopy,
    protected readonly text: () => TextInclude,
    protected readonly emits?: ConstrEmit<ChatMessageEmits>
  ) {
  }

  /**
   * Builds the ordered list of enabled action button descriptors.
   *
   * Формирует упорядоченный список включённых дескрипторов кнопок действий.
   * @returns array of action descriptors / массив дескрипторов действий
   */
  getList(): ChatMessageActionDescriptor[] {
    const list: ChatMessageActionDescriptor[] = []
    const text = this.text()

    if (this.props.copyable && isFilled(this.props.content)) {
      const isCopied = this.copy().isCopied()

      list.push({
        key: 'copy',
        icon: isCopied ? this.props.iconCopied : this.props.iconCopy,
        label: isCopied ? text.copiedClipboard : text.copy,
        active: isCopied,
        onClick: () => {
          void this.copy().copy()
        }
      })
    }

    if (this.props.quotable) {
      list.push({
        key: 'quote',
        icon: this.props.iconQuote,
        label: text.reply ?? text.quote,
        onClick: this.onQuote
      })
    }

    if (this.props.regeneratable) {
      list.push({
        key: 'regenerate',
        icon: this.props.iconRegenerate,
        label: text.regenerate,
        onClick: this.onRegenerate
      })
    }

    if (this.props.feedbackable) {
      list.push({
        key: 'like',
        icon: this.props.iconLike,
        label: text.like,
        active: this.props.feedback === 'like',
        onClick: () => this.onFeedback('like')
      })
      list.push({
        key: 'dislike',
        icon: this.props.iconDislike,
        label: text.dislike,
        active: this.props.feedback === 'dislike',
        onClick: () => this.onFeedback('dislike')
      })
    }

    if (this.props.editable) {
      list.push({
        key: 'edit',
        icon: this.props.iconEdit,
        label: text.edit,
        onClick: this.onEdit
      })
    }

    const isRetryVisible = this.props.retryable === true
      || (this.props.status === 'error' && this.props.retryable !== false)

    if (isRetryVisible) {
      list.push({
        key: 'retry',
        icon: this.props.iconRetry,
        label: text.retry,
        onClick: this.onRetry
      })
    }

    return list
  }

  /**
   * Emits edit event.
   *
   * Отправляет событие редактирования.
   */
  readonly onEdit = (): void => {
    this.emits?.('edit', this.props.id)
  }

  /**
   * Toggles like or dislike feedback and emits feedback event.
   *
   * Переключает оценку лайк/дизлайк и отправляет событие feedback.
   * @param value requested rating / запрашиваемая оценка
   */
  readonly onFeedback = (value: Exclude<ChatMessageFeedback, undefined>): void => {
    const nextValue: ChatMessageFeedback = this.props.feedback === value ? undefined : value
    this.emits?.('feedback', nextValue, this.props.id)
  }

  /**
   * Emits quote event for the whole message.
   *
   * Отправляет событие quote для всего сообщения.
   */
  readonly onQuote = (): void => {
    this.emits?.('quote', {
      messageId: this.props.id,
      author: this.props.authorName,
      text: this.props.content ?? ''
    })
  }

  /**
   * Emits regenerate event.
   *
   * Отправляет событие повторной генерации.
   */
  readonly onRegenerate = (): void => {
    this.emits?.('regenerate', this.props.id)
  }

  /**
   * Emits retry event.
   *
   * Отправляет событие повтора отправки.
   */
  readonly onRetry = (): void => {
    this.emits?.('retry', this.props.id)
  }
}
