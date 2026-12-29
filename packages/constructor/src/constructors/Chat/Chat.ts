import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'

import { BadgeInclude } from '../Badge'
import { ButtonInclude } from '../Button'
import { ChatComposerInclude } from '../ChatComposer'
import { ScrollbarInclude } from '../Scrollbar'

import { ChatDrop } from './ChatDrop'
import { ChatScroll } from './ChatScroll'

import type { AriaList } from '../../types/ariaTypes'
import type { ChatComposerSubmitData } from '../ChatComposer'
import type { ChatMessageItem } from '../ChatMessage'
import type { ChatSlotData } from './basicTypes'
import type { ChatProps } from './props'
import type {
  ChatComponents,
  ChatEmits,
  ChatSlots
} from './types'

/** Chat dependency constructors type / Тип конструкторов зависимостей Chat */
export type ChatConstructors = {
  /** Unread badge include constructor / Конструктор включения бейджа непрочитанных */
  badge: typeof BadgeInclude
  /** Scroll-to-bottom button include constructor / Конструктор включения кнопки прокрутки вниз */
  buttonScrollBottom: typeof ButtonInclude
  /** Embedded composer include constructor / Конструктор включения встроенного композера */
  composer: typeof ChatComposerInclude
  /** Drag-and-drop overlay controller constructor / Конструктор контроллера оверлея сброса файлов */
  drop: typeof ChatDrop
  /** Scroll and highlight coordinator constructor / Конструктор координатора прокрутки и подсветки */
  scroll: typeof ChatScroll
  /** Scrollbar include constructor / Конструктор включения скроллбара */
  scrollbar: typeof ScrollbarInclude
  /** Text localization controller constructor / Конструктор контроллера локализации текста */
  text: typeof TextInclude
}

/**
 * Chat orchestrator class providing a complete, transport-agnostic workspace container
 * for AI assistants, live operators, and hybrid handoff flows.
 *
 * Класс-оркестратор Chat: универсальный контейнер рабочего пространства чата
 * для ИИ-ассистентов, живых операторов и гибридных сценариев передачи диалога.
 */
export class Chat extends DesignLogicAbstract<
  HTMLDivElement,
  ChatComponents,
  ChatEmits,
  ChatSlots,
  ChatProps,
  ChatConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatConstructors> = {
    badge: {
      item: BadgeInclude,
      canCreate: () => Boolean(this.props.unreadCount && this.props.unreadCount > 0),
      parameters: () => [
        () => ({
          badge: this.props.unreadCount,
          badgeAttrs: this.props.badgeAttrs
        }),
        this.naming,
        this.components
      ]
    },
    buttonScrollBottom: {
      item: ButtonInclude,
      canCreate: () => this.i('scroll').isScrollBottomVisible(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          icon: this.props.iconScrollBottom,
          onClick: this.i('scroll').onScrollBottomClick,
          ...AriaStaticInclude.label(this.i('text').chatScrollBottom)
        }),
        'scrollBottomButton'
      ]
    },
    composer: {
      item: ChatComposerInclude,
      canCreate: () => Boolean(this.props.showComposer),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          onSubmit: (data: ChatComposerSubmitData) => {
            this.emits?.('submit', data)
          },
          onStop: () => this.emits?.('stop'),
          onAttach: (files: File[]) => this.emits?.('attach', files),
          onAttachReject: (files: File[], reason: 'size' | 'count') => {
            this.emits?.('attachReject', files, reason)
          }
        })
      ]
    },
    drop: {
      item: ChatDrop,
      conditions: () => this.props.droppable !== false,
      canCreate: () => this.props.droppable !== false,
      parameters: () => [
        this.props,
        this.emits
      ]
    },
    scroll: {
      item: ChatScroll,
      conditions: () => true,
      parameters: () => [
        this.props,
        this.emits
      ]
    },
    scrollbar: {
      item: ScrollbarInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Returns ARIA attributes for the chat root landmark.
   *
   * Возвращает ARIA-атрибуты для корневого ориентира чата.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.label(this.i('text').chat)
    }
  }

  /**
   * Returns root container bindings including accessible region label and drop listeners.
   *
   * Возвращает привязки корневого контейнера, включая доступное имя области и обработчики сброса файлов.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const dropBinds = this.callInstance(
      'drop',
      item => ({
        onDragenter: item.onDragEnter,
        onDragover: item.onDragOver,
        onDragleave: item.onDragLeave,
        onDrop: item.onDrop
      }),
      {}
    )

    return {
      ...this.aria,
      ...dropBinds
    }
  }

  /**
   * Returns dynamic status classes for the root container.
   *
   * Возвращает динамические классы статусов для корневого контейнера.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('enter')]: this.callInstanceBoolean('drop', item => item.dragging.value)
    }
  }

  /**
   * Returns scoped slot data shared with all Chat slots.
   *
   * Возвращает данные, передаваемые во все слоты Chat.
   * @returns slot data / данные слота
   */
  get slotData(): ChatSlotData {
    const scroll = this.i('scroll')

    return {
      isEmpty: this.isEmpty(),
      atBottom: scroll.isAtBottom(),
      dragging: this.callInstanceBoolean('drop', item => item.dragging.value),
      unreadCount: this.props.unreadCount ?? 0,
      highlightedMessageId: scroll.highlightedMessageId.value,
      scrollToBottom: scroll.scrollToBottom,
      scrollToMessage: scroll.scrollToMessage
    }
  }

  /**
   * Checks whether the chat message list is currently empty (no default slot and no messages).
   *
   * Проверяет, пуста ли лента сообщений чата.
   * @returns true if empty / true, если лента пуста
   */
  isEmpty(): boolean {
    if (this.slots?.default) {
      return false
    }

    return !this.props.messages || this.props.messages.length === 0
  }

  /**
   * Checks whether a message at the given index should be visually grouped with the previous message.
   *
   * Проверяет, нужно ли визуально сгруппировать сообщение с предыдущим.
   * @param message current message item / текущее сообщение
   * @param index message index / индекс сообщения
   * @returns true if grouped / true, если сгруппировано
   */
  isMessageGrouped(message: ChatMessageItem, index: number): boolean {
    if (message.grouped !== undefined) {
      return message.grouped
    }

    if (this.props.autoGroup === false || index <= 0 || message.role === 'system') {
      return false
    }

    const previous = this.props.messages?.[index - 1]

    if (!previous || previous.role === 'system') {
      return false
    }

    return (previous.role ?? 'assistant') === (message.role ?? 'assistant')
      && (previous.authorName ?? '') === (message.authorName ?? '')
  }

  /**
   * Resolves typing/status bar text when active.
   *
   * Разрешает текст строки статуса набора/активности.
   * @returns status text or undefined / текст статуса или undefined
   */
  getStatusBarText(): string | undefined {
    if (isFilled(this.props.typingText)) {
      return this.props.typingText
    }

    if (this.props.typing) {
      return this.i('text').chatTyping
    }

    return undefined
  }

  /**
   * Focuses the embedded composer when mounted.
   *
   * Переводит фокус во встроенный композер при его наличии.
   */
  readonly focusComposer = (): void => {
    this.callInstance('composer', item => item.getElement()?.focus?.())
  }
}
