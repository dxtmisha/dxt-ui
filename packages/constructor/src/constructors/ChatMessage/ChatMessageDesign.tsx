import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { ChatMessage } from './ChatMessage'

import type { ChatAttachmentItem } from '../ChatComposer'
import type { ChatChoiceOption, ChatChoicesValue } from '../ChatChoices'
import type { ChatQuoteItem } from '../ChatQuote'
import type { ChatMessageProps } from './props'
import type {
  ChatMessageClasses,
  ChatMessageComponents,
  ChatMessageEmits,
  ChatMessageExpose,
  ChatMessageSlots
} from './types'

/**
 * ChatMessageDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatMessageDesign.
 */
export class ChatMessageDesign<
  COMP extends ChatMessageComponents,
  EXPOSE extends ChatMessageExpose,
  CLASSES extends ChatMessageClasses,
  P extends ChatMessageProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatMessageEmits,
    EXPOSE,
    ChatMessageSlots,
    CLASSES,
    P
  > {
  /** ChatMessage logic constructor / Логический конструктор ChatMessage */
  protected readonly item: ChatMessage

  /**
   * Constructor for creating a ChatMessageDesign instance.
   *
   * Конструктор для создания экземпляра ChatMessageDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatMessageEmits, P>,
    ItemConstructor: typeof ChatMessage = ChatMessage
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
   * Renders the avatar column (keeps spacer alignment when grouped).
   *
   * Рендерит колонку аватара (сохраняя выравнивание при группировке).
   * @returns avatar VNodes / VNode аватара
   */
  readonly renderAvatar = (): VNode[] => {
    if (!this.item.hasAvatar()) {
      return []
    }

    if (this.props.grouped) {
      return [
        h('div', mergeProps(AriaStaticInclude.hidden(), { key: 'avatar', class: this.classes?.value.avatar }))
      ]
    }

    if (this.slots?.avatar) {
      return [
        h('div', { key: 'avatar', class: this.classes?.value.avatar }, [this.slots.avatar(this.item.slotData)])
      ]
    }

    const avatarValue: ChatMessageProps['avatar'] = this.props.avatar
    const avatarProps = isString(avatarValue)
      ? { image: avatarValue, label: this.props.authorName }
      : (avatarValue ?? {})

    if (this.components?.is('avatar')) {
      const rendered = this.components.renderOne(
        'avatar',
        mergeProps(
          {
            reduction: true,
            isSkeleton: this.props.isSkeleton
          },
          avatarProps,
          this.props.avatarAttrs ?? {}
        )
      )

      if (rendered) {
        return [
          h('div', { key: 'avatar', class: this.classes?.value.avatar }, [rendered])
        ]
      }
    }

    const fallbackText = Array.from((this.props.authorName ?? '').trim()).slice(0, 2).join('').toUpperCase()
    const safeAvatarUrl = isString(avatarValue) ? this.getSafeImageUrl(avatarValue) : undefined

    return [
      h(
        'div',
        {
          key: 'avatar',
          class: [this.classes?.value.avatar, this.item.getSkeletonBackgroundClass()]
        },
        safeAvatarUrl
          ? [h('img', { src: safeAvatarUrl, alt: this.props.authorName ?? '' })]
          : fallbackText
      )
    ]
  }

  /**
   * Renders the author metadata header above the bubble.
   *
   * Рендерит заголовок метаданных автора над пузырём сообщения.
   * @returns meta VNodes / VNode метаданных
   */
  readonly renderMeta = (): VNode[] => {
    if (!this.item.hasMeta()) {
      return []
    }

    if (this.slots?.meta) {
      return [
        h('div', { key: 'meta', class: this.classes?.value.meta }, [this.slots.meta(this.item.slotData)])
      ]
    }

    const nodes: VNode[] = []
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonTextClass = this.item.getSkeletonTextClass()
    const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()

    if (isFilled(this.props.authorName)) {
      nodes.push(
        h('span', { key: 'author', class: [this.classes?.value.author, skeletonTextClass] }, this.props.authorName)
      )
    }

    if (isFilled(this.props.authorBadge)) {
      if (this.components?.is('badge')) {
        const badgeNode = this.components.renderOne(
          'badge',
          mergeProps(
            {
              key: 'badge',
              class: this.classes?.value.badge,
              label: this.props.authorBadge,
              isSkeleton: this.props.isSkeleton
            },
            this.props.badgeAttrs ?? {}
          )
        )

        if (badgeNode) {
          nodes.push(badgeNode)
        }
      } else {
        nodes.push(
          h('span', { key: 'badge', class: [this.classes?.value.badge, skeletonBackgroundClass] }, this.props.authorBadge)
        )
      }
    }

    if (isFilled(this.props.time) && this.item.getTimePlacement() === 'meta') {
      nodes.push(
        h('time', { key: 'time', class: [this.classes?.value.time, skeletonTextVariantClass], title: this.props.timeTitle }, this.props.time)
      )
    }

    return [
      h('div', { key: 'meta', class: this.classes?.value.meta }, nodes)
    ]
  }

  /**
   * Renders quoted references attached to this message.
   *
   * Рендерит прикреплённые к сообщению цитаты.
   * @returns quotes VNodes / VNode цитат
   */
  readonly renderQuotes = (): VNode[] => {
    const quotes = this.props.quotes ?? []

    if (quotes.length === 0) {
      return []
    }

    const isInnerSkeleton = Boolean(this.props.isSkeleton) && !this.item.hasBubbleBackground()
    const skeletonBackgroundClass = isInnerSkeleton ? this.item.getSkeletonBackgroundClass() : ''

    return [
      h(
        'div',
        { key: 'quotes', class: this.classes?.value.quotes },
        quotes.map((quote: ChatQuoteItem, index: number) => {
          const key = quote.id ?? `${quote.messageId ?? 'quote'}-${index}`

          if (this.components?.is('chatQuote')) {
            const rendered = this.components.renderOne(
              'chatQuote',
              mergeProps(
                {
                  key,
                  id: quote.id,
                  messageId: quote.messageId,
                  author: quote.author,
                  text: quote.text,
                  clickable: isFilled(quote.messageId),
                  ...(isInnerSkeleton ? { isSkeleton: true } : {}),
                  onClick: () => this.emits?.('quoteClick', quote)
                },
                this.props.chatQuoteAttrs ?? {}
              )
            )

            if (rendered) {
              return rendered
            }
          }

          const isClickable = isFilled(quote.messageId)

          return h(
            isClickable ? 'button' : 'div',
            isClickable
              ? {
                  key,
                  type: 'button',
                  class: skeletonBackgroundClass || undefined,
                  onClick: () => this.emits?.('quoteClick', quote)
                }
              : {
                  key,
                  class: skeletonBackgroundClass || undefined
                },
            quote.author ? `${quote.author}: ${quote.text}` : quote.text
          )
        })
      )
    ]
  }

  /**
   * Renders files or image attachments inside the message.
   *
   * Рендерит прикреплённые файлы или изображения внутри сообщения.
   * @returns attachments VNodes / VNode вложений
   */
  readonly renderAttachments = (): VNode[] => {
    if (this.slots?.attachments) {
      return [
        h('div', { key: 'attachments', class: this.classes?.value.attachments }, [this.slots.attachments(this.item.slotData)])
      ]
    }

    const attachments = this.props.attachments ?? []

    if (attachments.length === 0) {
      return []
    }

    const isInnerSkeleton = Boolean(this.props.isSkeleton) && !this.item.hasBubbleBackground()
    const skeletonBackgroundClass = isInnerSkeleton ? this.item.getSkeletonBackgroundClass() : ''

    return [
      h(
        'div',
        { key: 'attachments', class: this.classes?.value.attachments },
        attachments.map((attachment: ChatAttachmentItem, index: number) => {
          if (this.components?.is('inputFileItem')) {
            const rendered = this.components.renderOne(
              'inputFileItem',
              mergeProps(
                {
                  key: attachment.id,
                  class: this.classes?.value.attachment,
                  appearance: 'compact',
                  readonly: true,
                  confirmDelete: false,
                  crop: false,
                  ...(isInnerSkeleton ? { isSkeleton: true } : {}),
                  value: {
                    id: attachment.id,
                    name: attachment.name,
                    size: attachment.size,
                    type: attachment.type,
                    value: attachment.url,
                    file: attachment.file
                  },
                  file: attachment.file,
                  status: attachment.status ?? 'idle',
                  ...(attachment.error ? { textError: attachment.error } : {}),
                  onClick: () => this.emits?.('attachmentClick', attachment, index)
                },
                this.props.inputFileItemAttrs ?? {}
              )
            )

            if (rendered) {
              return rendered
            }
          }

          const previewUrl = this.getSafeImageUrl(attachment.url)
          const isImage = Boolean(previewUrl && (!attachment.type || attachment.type.startsWith('image/')))

          return h(
            'button',
            {
              key: attachment.id,
              type: 'button',
              class: [this.classes?.value.attachment, skeletonBackgroundClass],
              onClick: () => this.emits?.('attachmentClick', attachment, index)
            },
            [
              ...(isImage && previewUrl ? [h('img', { key: 'img', src: previewUrl, alt: attachment.name })] : []),
              h('span', { key: 'name' }, attachment.name)
            ]
          )
        })
      )
    ]
  }

  /**
   * Renders the message content body, typing dots when thinking, and selection quote popover.
   *
   * Рендерит текстовое тело сообщения, индикатор набора при thinking и кнопку цитирования выделения.
   * @returns content VNodes / VNode содержимого
   */
  readonly renderContent = (): VNode[] => {
    const hasBubbleBackground = this.item.hasBubbleBackground()
    const skeletonContentClass = hasBubbleBackground ? '' : this.item.getSkeletonTextVariantClass()
    const skeletonDotClass = hasBubbleBackground ? '' : this.item.getSkeletonBackgroundClass()
    const selectionRef = this.item.callInstance('selection', item => item.contentElement)
    const nodes: VNode[] = []

    if (this.slots?.default) {
      nodes.push(
        h(
          'div',
          {
            key: 'content',
            ref: selectionRef,
            class: [this.classes?.value.content, skeletonContentClass]
          },
          [this.slots.default(this.item.slotData)]
        )
      )
    } else if (isFilled(this.props.content)) {
      nodes.push(
        h(
          'div',
          {
            key: 'content',
            ref: selectionRef,
            class: [this.classes?.value.content, skeletonContentClass]
          },
          this.props.content
        )
      )
    } else if (this.item.isThinking()) {
      nodes.push(
        h(
          'div',
          {
            'key': 'typing',
            'class': this.classes?.value.typing,
            'role': 'status',
            'aria-label': this.item.i('text').chatThinking
          },
          [
            h('span', mergeProps(AriaStaticInclude.hidden(), { key: 'dot1', class: [this.classes?.value.typingDot, skeletonDotClass] })),
            h('span', mergeProps(AriaStaticInclude.hidden(), { key: 'dot2', class: [this.classes?.value.typingDot, skeletonDotClass] })),
            h('span', mergeProps(AriaStaticInclude.hidden(), { key: 'dot3', class: [this.classes?.value.typingDot, skeletonDotClass] }))
          ]
        )
      )
    }

    if (this.item.callInstanceBoolean('selection', item => item.hasSelection())) {
      const quoteLabel = this.item.i('text').quote ?? 'Quote'

      nodes.push(
        h(
          'button',
          {
            'key': 'selectionAction',
            'type': 'button',
            'class': this.classes?.value.selectionAction,
            'aria-label': quoteLabel,
            'onMousedown': (event: MouseEvent) => event.preventDefault(),
            'onClick': () => this.item.callInstance('selection', item => item.quoteSelection())
          },
          `“ ${quoteLabel}`
        )
      )
    }

    return nodes
  }

  /**
   * Renders embedded ChatChoices or the custom choices slot.
   *
   * Рендерит встроенный ChatChoices или пользовательский слот choices.
   * @returns choices VNodes / VNode вариантов ответа
   */
  readonly renderChoices = (): VNode[] => {
    if (this.slots?.choices) {
      return [
        h('div', { key: 'choices', class: this.classes?.value.choices }, [this.slots.choices(this.item.slotData)])
      ]
    }

    if (!this.props.choices) {
      return []
    }

    if (this.components?.is('chatChoices')) {
      const rendered = this.components.renderOne(
        'chatChoices',
        mergeProps(
          {
            key: 'chatChoices',
            isSkeleton: this.props.isSkeleton
          },
          this.props.choices,
          this.props.chatChoicesAttrs ?? {},
          {
            onSelect: (option: ChatChoiceOption, value: ChatChoicesValue) => {
              this.emits?.('choiceSelect', option, value, this.props.id)
            },
            onSubmit: (value: ChatChoicesValue, options: ChatChoiceOption[]) => {
              this.emits?.('choiceSubmit', value, options, this.props.id)
            },
            onCancel: () => {
              this.emits?.('choiceCancel', this.props.id)
            },
            onCustom: () => {
              this.emits?.('choiceCustom', this.props.id)
            }
          }
        )
      )

      if (rendered) {
        return [
          h('div', { key: 'choices', class: this.classes?.value.choices }, [rendered])
        ]
      }
    }

    return []
  }

  /**
   * Renders the footer row with action buttons, timestamp (when in footer), and delivery status.
   *
   * Рендерит нижнюю строку с кнопками действий, временем и статусом доставки.
   * @returns footer VNodes / VNode подвала сообщения
   */
  readonly renderFooter = (): VNode[] => {
    if (this.slots?.footer) {
      return [
        h('div', { key: 'footer', class: this.classes?.value.footer }, [this.slots.footer(this.item.slotData)])
      ]
    }

    if (this.item.isSystem()) {
      return []
    }

    const actionList = this.item.i('actions').getList()
    const hasActionsSlot = Boolean(this.slots?.actions)
    const showFooterTime = isFilled(this.props.time) && this.item.getTimePlacement() === 'footer'
    const deliveryLabel = this.item.getDeliveryLabel()

    if (actionList.length === 0 && !hasActionsSlot && !showFooterTime && !deliveryLabel) {
      return []
    }

    const footerNodes: VNode[] = []
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()

    if (actionList.length > 0 || hasActionsSlot) {
      const actionButtons = actionList.map((action) => {
        if (this.components?.is('button')) {
          const rendered = this.components.renderOne(
            'button',
            mergeProps(
              {
                'key': action.key,
                'type': 'button',
                'icon': action.icon,
                'selected': action.active,
                'isSkeleton': this.props.isSkeleton,
                'aria-label': action.label,
                'aria-pressed': action.key === 'like' || action.key === 'dislike'
                  ? (action.active ? 'true' : 'false')
                  : undefined,
                'onClick': action.onClick
              },
              this.props.buttonAttrs ?? {}
            )
          )

          if (rendered) {
            return rendered
          }
        }

        return h(
          'button',
          {
            'key': action.key,
            'type': 'button',
            'class': skeletonBackgroundClass || undefined,
            'data-chat-action': action.key,
            'aria-label': action.label,
            'aria-pressed': action.key === 'like' || action.key === 'dislike'
              ? (action.active ? 'true' : 'false')
              : undefined,
            'onClick': action.onClick
          },
          action.label ?? action.key
        )
      })

      if (this.slots?.actions) {
        actionButtons.push(this.slots.actions(this.item.slotData))
      }

      footerNodes.push(
        h('div', { key: 'actions', class: this.classes?.value.actions }, actionButtons)
      )
    }

    if (showFooterTime) {
      footerNodes.push(
        h('time', { key: 'time', class: [this.classes?.value.time, skeletonTextVariantClass], title: this.props.timeTitle }, this.props.time)
      )
    }

    if (deliveryLabel) {
      footerNodes.push(
        h(
          'span',
          {
            'key': 'deliveryStatus',
            'class': [this.classes?.value.deliveryStatus, skeletonTextVariantClass],
            'data-status': this.props.status
          },
          deliveryLabel
        )
      )
    }

    return [
      h('div', { key: 'footer', class: this.classes?.value.footer }, footerNodes)
    ]
  }

  /**
   * Renders the screen-reader live status region for clipboard copy announcements.
   *
   * Рендерит скрытую живую область для объявления копирования программам чтения с экрана.
   * @returns live status VNode / VNode живой области
   */
  readonly renderLiveStatus = (): VNode => h(
    'span',
    {
      'key': 'liveStatus',
      'class': this.classes?.value.liveStatus,
      'role': 'status',
      'aria-live': 'polite',
      'aria-atomic': 'true'
    },
    this.item.callInstanceBoolean('copy', item => item.isCopied())
      ? (this.item.i('text').copiedClipboard ?? '')
      : ''
  )

  /**
   * Validates that an image URL uses a safe scheme before binding to an img src attribute.
   *
   * Проверяет, что URL изображения использует безопасную схему перед привязкой к атрибуту src тега img.
   * @param url candidate URL / исходный URL
   * @returns safe URL or undefined / безопасный URL или undefined
   */
  protected getSafeImageUrl(url?: string): string | undefined {
    if (!isFilled(url)) {
      return undefined
    }

    const trimmed = url.trim()

    if (/^(?:https?:\/\/|blob:|data:image\/|\/(?!\/))/i.test(trimmed)) {
      return trimmed
    }

    return undefined
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      copy: () => this.item.i('copy').copy(),
      clearSelection: () => this.item.callInstance('selection', item => item.clear())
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
        avatar: this.naming.getSubClass('avatar'),
        container: this.naming.getSubClass('container'),
        meta: this.naming.getSubClass('meta'),
        author: this.naming.getSubClass('author'),
        badge: this.naming.getSubClass('badge'),
        time: this.naming.getSubClass('time'),
        before: this.naming.getSubClass('before'),
        bubble: this.naming.getSubClass('bubble'),
        quotes: this.naming.getSubClass('quotes'),
        attachments: this.naming.getSubClass('attachments'),
        attachment: this.naming.getSubClass('attachment'),
        content: this.naming.getSubClass('content'),
        typing: this.naming.getSubClass('typing'),
        typingDot: this.naming.getSubClass('typingDot'),
        after: this.naming.getSubClass('after'),
        choices: this.naming.getSubClass('choices'),
        footer: this.naming.getSubClass('footer'),
        actions: this.naming.getSubClass('actions'),
        deliveryStatus: this.naming.getSubClass('deliveryStatus'),
        selectionAction: this.naming.getSubClass('selectionAction'),
        liveStatus: this.naming.getSubClass('liveStatus')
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
    const bubbleChildren: VNode[] = [
      ...this.renderQuotes(),
      ...this.renderAttachments(),
      ...this.renderContent()
    ]

    const bubbleSkeletonClass = this.item.hasBubbleBackground()
      ? this.item.getSkeletonBackgroundClass()
      : ''

    const containerChildren: VNode[] = [
      ...this.renderMeta(),
      ...(this.slots?.before
        ? [h('div', { key: 'before', class: this.classes?.value.before }, [this.slots.before(this.item.slotData)])]
        : []),
      ...(bubbleChildren.length > 0
        ? [h('div', { key: 'bubble', class: [this.classes?.value.bubble, bubbleSkeletonClass] }, bubbleChildren)]
        : []),
      ...(this.slots?.after
        ? [h('div', { key: 'after', class: this.classes?.value.after }, [this.slots.after(this.item.slotData)])]
        : []),
      ...this.renderChoices(),
      ...this.renderFooter()
    ]

    return h(
      'article',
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
        ...this.renderAvatar(),
        h('div', { key: 'container', class: this.classes?.value.container }, containerChildren),
        this.renderLiveStatus()
      ]
    )
  }
}
