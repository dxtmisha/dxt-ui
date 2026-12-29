import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  getObjectNoUndefined,
  isFilled
} from '@dxtmisha/functional'

import { Chat } from './Chat'

import type { ChatChoiceOption, ChatChoicesValue } from '../ChatChoices'
import type { ChatAttachmentItem } from '../ChatComposer'
import type { ChatMessageFeedback, ChatMessageItem } from '../ChatMessage'
import type { ChatQuoteItem } from '../ChatQuote'
import type { ChatProps } from './props'
import type {
  ChatClasses,
  ChatComponents,
  ChatEmits,
  ChatExpose,
  ChatSlots
} from './types'

/**
 * ChatDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatDesign.
 */
export class ChatDesign<
  COMP extends ChatComponents,
  EXPOSE extends ChatExpose,
  CLASSES extends ChatClasses,
  P extends ChatProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatEmits,
    EXPOSE,
    ChatSlots,
    CLASSES,
    P
  > {
  /** Chat logic constructor / Логический конструктор Chat */
  protected readonly item: Chat

  /**
   * Constructor for creating a ChatDesign instance.
   *
   * Конструктор для создания экземпляра ChatDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatEmits, P>,
    ItemConstructor: typeof Chat = Chat
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders optional top header bar.
   *
   * Рендерит необязательную верхнюю шапку чата.
   * @returns header VNodes / VNode шапки
   */
  readonly renderHeader = (): VNode[] => {
    if (!this.slots?.header) {
      return []
    }

    return [
      h('header', { key: 'header', class: this.classes?.value.header }, [this.slots.header(this.item.slotData)])
    ]
  }

  /**
   * Renders empty state welcome message and optional starter suggestion chips.
   *
   * Рендерит приветствие пустого состояния и необязательные стартовые подсказки.
   * @returns empty state VNodes / VNode пустого состояния
   */
  readonly renderEmpty = (): VNode[] => {
    if (!this.item.isEmpty()) {
      return []
    }

    const suggestions = this.props.suggestions ?? []
    const hasCustomEmpty = Boolean(this.slots?.empty)
    const hasDefaultText = isFilled(this.props.emptyTitle) || isFilled(this.props.emptyDescription)

    if (!hasCustomEmpty && !hasDefaultText && suggestions.length === 0) {
      return []
    }

    const children: VNode[] = []

    if (this.slots?.empty) {
      children.push(this.slots.empty(this.item.slotData))
    } else {
      if (isFilled(this.props.emptyTitle)) {
        children.push(
          h('div', { key: 'emptyTitle', class: this.classes?.value.emptyTitle }, this.props.emptyTitle)
        )
      }

      if (isFilled(this.props.emptyDescription)) {
        children.push(
          h('div', { key: 'emptyDescription', class: this.classes?.value.emptyDescription }, this.props.emptyDescription)
        )
      }
    }

    if (suggestions.length > 0) {
      children.push(
        h(
          'div',
          { key: 'suggestions', class: this.classes?.value.suggestions },
          suggestions.map(option => h(
            'button',
            {
              'key': option.value,
              'type': 'button',
              'disabled': option.disabled || undefined,
              'data-chat-suggestion': option.value,
              'onClick': () => this.emits?.('suggestionSelect', option)
            },
            option.label
          ))
        )
      )
    }

    return [
      h('div', { key: 'empty', class: this.classes?.value.empty }, children)
    ]
  }

  /**
   * Renders declarative messages when no default slot is provided.
   *
   * Рендерит декларативный список сообщений, если не передан слот default.
   * @returns rendered message VNodes / отрендеренные VNode сообщений
   */
  readonly renderMessages = (): VNode[] => {
    if (this.slots?.default) {
      return [this.slots.default(this.item.slotData)]
    }

    const messages = this.props.messages ?? []
    const scroll = this.item.i('scroll')
    const highlightedId = scroll.highlightedMessageId.value

    return messages.map((message: ChatMessageItem, index: number) => {
      const grouped = this.item.isMessageGrouped(message, index)
      const highlighted = Boolean(message.highlighted || (highlightedId && highlightedId === message.id))

      if (this.slots?.message) {
        return this.slots.message({ message, index, grouped, highlighted })
      }

      if (this.components?.is('chatMessage')) {
        const rendered = this.components.renderOne(
          'chatMessage',
          mergeProps(
            this.props.chatMessageAttrs ?? {},
            getObjectNoUndefined({
              key: message.id,
              id: message.id,
              role: message.role,
              align: message.align,
              layout: this.props.layout,
              authorName: message.authorName,
              authorBadge: message.authorBadge,
              avatar: message.avatar,
              content: message.content,
              time: message.time,
              timeTitle: message.timeTitle,
              status: message.status,
              quotes: message.quotes,
              attachments: message.attachments,
              choices: message.choices,
              feedback: message.feedback,
              grouped,
              highlighted,
              copyable: message.copyable,
              quotable: message.quotable,
              regeneratable: message.regeneratable,
              feedbackable: message.feedbackable,
              editable: message.editable,
              retryable: message.retryable,
              onQuote: (item: ChatQuoteItem) => this.emits?.('quote', item),
              onQuoteClick: (item: ChatQuoteItem) => {
                if (item.messageId) {
                  scroll.scrollToMessage(item.messageId)
                }

                this.emits?.('quoteClick', item)
              },
              onCopy: (value: string, id?: string) => this.emits?.('copy', value, id),
              onRegenerate: (id?: string) => this.emits?.('regenerate', id),
              onFeedback: (value: ChatMessageFeedback, id?: string) => this.emits?.('feedback', value, id),
              onEdit: (id?: string) => this.emits?.('edit', id),
              onRetry: (id?: string) => this.emits?.('retry', id),
              onAttachmentClick: (item: ChatAttachmentItem, attachmentIndex: number) => {
                this.emits?.('attachmentClick', item, attachmentIndex)
              },
              onChoiceSelect: (option: ChatChoiceOption, value: ChatChoicesValue, id?: string) => {
                this.emits?.('choiceSelect', option, value, id)
              },
              onChoiceSubmit: (value: ChatChoicesValue, options: ChatChoiceOption[], id?: string) => {
                this.emits?.('choiceSubmit', value, options, id)
              },
              onChoiceCancel: (id?: string) => this.emits?.('choiceCancel', id),
              onChoiceCustom: (id?: string) => this.emits?.('choiceCustom', id)
            })
          )
        )

        if (rendered) {
          return rendered
        }
      }

      return h(
        'article',
        {
          'key': message.id,
          'data-message-id': message.id
        },
        message.content ?? ''
      )
    })
  }

  /**
   * Renders the scrollable message thread body with role="log" and aria-live="polite".
   *
   * Рендерит прокручиваемое тело ленты сообщений с role="log" и aria-live="polite".
   * @returns body VNodes / VNode тела чата
   */
  readonly renderBody = (): VNode[] => {
    const scroll = this.item.i('scroll')
    const feedContent = h(
      'div',
      {
        'key': 'messages',
        'class': this.classes?.value.messages,
        'role': 'log',
        'aria-live': 'polite',
        'aria-relevant': 'additions text'
      },
      [
        ...this.renderEmpty(),
        ...this.renderMessages()
      ]
    )

    return this.item.i('scrollbar').render(
      () => [feedContent],
      {
        key: 'body',
        ref: scroll.bodyElement,
        class: this.classes?.value.body,
        onScroll: scroll.onScroll
      }
    )
  }

  /**
   * Renders the live typing / activity status bar above the footer.
   *
   * Рендерит строку статуса активности или набора над подвалом.
   * @returns status bar VNodes / VNode строки статуса
   */
  readonly renderStatusBar = (): VNode[] => {
    if (this.slots?.statusBar) {
      return [
        h(
          'div',
          {
            'key': 'statusBar',
            'class': this.classes?.value.statusBar,
            'role': 'status',
            'aria-live': 'polite'
          },
          [this.slots.statusBar(this.item.slotData)]
        )
      ]
    }

    const statusText = this.item.getStatusBarText()

    if (!isFilled(statusText)) {
      return []
    }

    return [
      h(
        'div',
        {
          'key': 'statusBar',
          'class': this.classes?.value.statusBar,
          'role': 'status',
          'aria-live': 'polite'
        },
        statusText
      )
    ]
  }

  /**
   * Renders the floating scroll-to-bottom trigger button with optional unread badge.
   *
   * Рендерит плавающую кнопку прокрутки вниз с необязательным бейджем непрочитанных.
   * @returns scroll-to-bottom VNodes / VNode кнопки прокрутки вниз
   */
  readonly renderScrollBottom = (): VNode[] => {
    const scroll = this.item.i('scroll')

    if (!scroll.isScrollBottomVisible()) {
      return []
    }

    const buttonNodes = this.item.callInstance('buttonScrollBottom', item => item.render(), [])
    const badgeNodes = this.item.callInstance('badge', item => item.render(), [])
    const triggerNode = buttonNodes.length > 0
      ? buttonNodes
      : [
          h(
            'button',
            {
              'key': 'scrollBottomButton',
              'type': 'button',
              'aria-label': this.item.i('text').chatScrollBottom,
              'onClick': scroll.onScrollBottomClick
            },
            '↓'
          )
        ]

    return [
      h(
        'div',
        {
          key: 'scrollBottom',
          class: this.classes?.value.scrollBottom
        },
        [
          ...triggerNode,
          ...(badgeNodes.length > 0
            ? badgeNodes
            : (this.props.unreadCount && this.props.unreadCount > 0
                ? [h('span', { 'key': 'unread', 'data-chat-unread': this.props.unreadCount }, String(this.props.unreadCount))]
                : []))
        ]
      )
    ]
  }

  /**
   * Renders full-chat drag-and-drop overlay when files are dragged over the container.
   *
   * Рендерит оверлей перетаскивания файлов поверх чата при наведении файлов.
   * @returns drop overlay VNodes / VNode оверлея перетаскивания
   */
  readonly renderDropOverlay = (): VNode[] => {
    if (!this.item.callInstanceBoolean('drop', item => item.dragging.value)) {
      return []
    }

    return [
      h(
        'div',
        {
          key: 'dropOverlay',
          class: this.classes?.value.dropOverlay
        },
        this.slots?.dropOverlay
          ? [this.slots.dropOverlay(this.item.slotData)]
          : [h('div', { key: 'dropLabel', class: this.classes?.value.dropLabel }, this.item.i('text').dropzone)]
      )
    ]
  }

  /**
   * Renders the footer region (custom footer slot or embedded ChatComposer).
   *
   * Рендерит нижнюю зону чата (слот footer или встроенный ChatComposer).
   * @returns footer VNodes / VNode подвала
   */
  readonly renderFooter = (): VNode[] => {
    if (this.slots?.footer) {
      return [
        h('footer', { key: 'footer', class: this.classes?.value.footer }, [this.slots.footer(this.item.slotData)])
      ]
    }

    if (this.props.showComposer) {
      const composerNodes = this.item.callInstance('composer', item => item.render(), [])

      if (composerNodes.length > 0) {
        return [
          h('footer', { key: 'footer', class: this.classes?.value.footer }, composerNodes)
        ]
      }
    }

    return []
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      scrollToBottom: (behavior?: ScrollBehavior) => this.item.i('scroll').scrollToBottom(behavior),
      scrollToMessage: (messageId: string) => this.item.i('scroll').scrollToMessage(messageId),
      isAtBottom: () => this.item.i('scroll').isAtBottom(),
      focusComposer: () => this.item.focusComposer()
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        header: this.naming.getSubClass('header'),
        body: this.naming.getSubClass('body'),
        messages: this.naming.getSubClass('messages'),
        empty: this.naming.getSubClass('empty'),
        emptyTitle: this.naming.getSubClass('emptyTitle'),
        emptyDescription: this.naming.getSubClass('emptyDescription'),
        suggestions: this.naming.getSubClass('suggestions'),
        statusBar: this.naming.getSubClass('statusBar'),
        scrollBottom: this.naming.getSubClass('scrollBottom'),
        dropOverlay: this.naming.getSubClass('dropOverlay'),
        dropLabel: this.naming.getSubClass('dropLabel'),
        footer: this.naming.getSubClass('footer')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'section',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderHeader(),
        ...this.renderBody(),
        ...this.renderScrollBottom(),
        ...this.renderStatusBar(),
        ...this.renderFooter(),
        ...this.renderDropOverlay()
      ]
    )
  }
}
