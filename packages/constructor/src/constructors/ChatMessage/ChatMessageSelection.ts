import { ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  EventItem,
  isDomRuntime,
  isFilled
} from '@dxtmisha/functional'

import type { ChatMessageProps } from './props'
import type { ChatMessageEmits } from './types'

/**
 * Tracks text selection inside a ChatMessage content block and exposes a floating quote trigger.
 *
 * Отслеживает выделение текста внутри блока содержимого ChatMessage и управляет всплывающей кнопкой цитирования.
 */
export class ChatMessageSelection extends DesignLifecycleAbstract {
  /** Currently selected non-empty excerpt inside message content / Текущий непустой выделенный фрагмент внутри сообщения */
  readonly selectedText = ref<string>('')

  /** Reference to the message content DOM container / Ссылка на DOM-контейнер содержимого сообщения */
  readonly contentElement = ref<HTMLDivElement | undefined>(undefined)

  /** Whether document selectionchange listener is currently registered / Зарегистрирован ли слушатель selectionchange на document */
  private selectionListening = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatMessageProps>,
    protected readonly emits?: ConstrEmit<ChatMessageEmits>
  ) {
    super()
  }

  /**
   * Checks whether text-selection quoting is active for this message.
   *
   * Проверяет, активно ли цитирование выделенного текста для данного сообщения.
   * @returns true if enabled and role is not system / true, если включено и роль не system
   */
  isEnabled(): boolean {
    return this.props.quotableSelection !== false && this.props.role !== 'system'
  }

  /**
   * Checks whether a non-empty excerpt is currently selected.
   *
   * Проверяет, выделен ли в данный момент непустой фрагмент текста.
   * @returns true if selection exists / true, если есть выделенный текст
   */
  hasSelection(): boolean {
    return this.isEnabled() && isFilled(this.selectedText.value)
  }

  /**
   * Clears stored selected excerpt and browser selection when it belongs to this message.
   *
   * Очищает сохранённый выделенный фрагмент и браузерное выделение, если оно находится внутри этого сообщения.
   */
  readonly clear = (): void => {
    this.selectedText.value = ''

    if (isDomRuntime()) {
      const selection = window.getSelection?.()

      if (selection && !selection.isCollapsed && this.isSelectionInsideContent(selection)) {
        selection.removeAllRanges()
      }
    }
  }

  /**
   * Registers managed document-level selection listeners when mounted.
   *
   * Регистрирует управляемые глобальные слушатели выделения текста при монтировании.
   */
  override readonly onMounted = (): void => {
    if (!isDomRuntime()) {
      return
    }

    if (!this.selectionListening) {
      document.addEventListener('selectionchange', this.onSelectionChange)
      this.selectionListening = true
    }

    this.registerEventItem(
      'keydown',
      () => new EventItem(window, 'keydown', this.onKeydown as EventListener),
      true
    )
  }

  /**
   * Evaluates current browser Selection against the message content element.
   *
   * Проверяет текущее браузерное выделение относительно контейнера содержимого сообщения.
   */
  readonly onSelectionChange = (): void => {
    if (!this.isEnabled() || !isDomRuntime()) {
      this.selectedText.value = ''
      return
    }

    const selection = window.getSelection?.()

    if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
      this.selectedText.value = ''
      return
    }

    if (!this.isSelectionInsideContent(selection)) {
      this.selectedText.value = ''
      return
    }

    this.selectedText.value = selection.toString().trim()
  }

  /**
   * Emits a quote event with the selected text excerpt and clears selection.
   *
   * Отправляет событие quote с выделенным фрагментом текста и сбрасывает выделение.
   */
  readonly quoteSelection = (): void => {
    const excerpt = this.selectedText.value.trim()

    if (!isFilled(excerpt)) {
      return
    }

    this.emits?.('quote', {
      messageId: this.props.id,
      author: this.props.authorName,
      text: excerpt
    })
    this.clear()
  }

  /**
   * Stops and removes all registered document and window event listeners.
   *
   * Останавливает и удаляет все зарегистрированные слушатели событий document и window.
   * @returns current instance / текущий экземпляр
   */
  override stopAll(): this {
    if (this.selectionListening && isDomRuntime()) {
      document.removeEventListener('selectionchange', this.onSelectionChange)
      this.selectionListening = false
    }

    return super.stopAll()
  }

  /**
   * Checks whether both endpoints of the browser Selection reside inside this message content element.
   *
   * Проверяет, находятся ли оба конца браузерного выделения внутри контейнера содержимого сообщения.
   * @param selection browser selection object / объект выделения браузера
   * @returns true if selection is contained within content / true, если выделение находится внутри содержимого
   */
  protected isSelectionInsideContent(selection: Selection): boolean {
    const container = this.contentElement.value

    if (!container) {
      return false
    }

    const anchorNode = selection.anchorNode
    const focusNode = selection.focusNode

    return Boolean(
      anchorNode
      && focusNode
      && container.contains(anchorNode)
      && container.contains(focusNode)
    )
  }

  /**
   * Clears selection action on Escape key.
   *
   * Скрывает кнопку цитирования выделения по клавише Escape.
   * @param event keyboard event / событие клавиатуры
   */
  protected readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && !event.isComposing && this.hasSelection()) {
      event.stopPropagation()
      this.clear()
    }
  }
}
