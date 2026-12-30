import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'

import { SkeletonInclude } from '../Skeleton'

import { ChatMessageActions } from './ChatMessageActions'
import { ChatMessageCopy } from './ChatMessageCopy'
import { ChatMessageSelection } from './ChatMessageSelection'

import type { AriaList } from '../../types/ariaTypes'
import type {
  ChatMessageAlign,
  ChatMessageRole,
  ChatMessageSlotData,
  ChatMessageTimePlacement
} from './basicTypes'
import type { ChatMessageProps } from './props'
import type {
  ChatMessageComponents,
  ChatMessageEmits,
  ChatMessageSlots
} from './types'

/** ChatMessage dependency constructors type / Тип конструкторов зависимостей ChatMessage */
export type ChatMessageConstructors = {
  /** Action bar coordinator constructor / Конструктор координатора панели действий */
  actions: typeof ChatMessageActions
  /** Clipboard copy controller constructor / Конструктор контроллера копирования */
  copy: typeof ChatMessageCopy
  /** Text selection quote controller constructor / Конструктор контроллера цитирования выделения */
  selection: typeof ChatMessageSelection
  /** Skeleton include constructor / Конструктор включения скелетона */
  skeleton: typeof SkeletonInclude
  /** Text localization controller constructor / Конструктор контроллера локализации текста */
  text: typeof TextInclude
}

/**
 * ChatMessage orchestrator class supporting AI, user, operator, and system messages
 * with bubbles/feed layouts, quotes, attachments, choices, streaming/thinking states, and action bar.
 *
 * Класс-оркестратор ChatMessage для сообщений ИИ, пользователя, оператора и системных событий
 * с режимами bubbles/feed, цитатами, вложениями, вариантами ответа, стримингом и панелью действий.
 */
export class ChatMessage extends DesignLogicAbstract<
  HTMLDivElement,
  ChatMessageComponents,
  ChatMessageEmits,
  ChatMessageSlots,
  ChatMessageProps,
  ChatMessageConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatMessageConstructors> = {
    actions: {
      item: ChatMessageActions,
      parameters: () => [
        this.props,
        () => this.i('copy'),
        () => this.i('text'),
        this.emits
      ]
    },
    copy: {
      item: ChatMessageCopy,
      parameters: () => [
        this.props,
        this.emits
      ]
    },
    selection: {
      item: ChatMessageSelection,
      conditions: () => this.props.quotableSelection !== false && this.props.role !== 'system',
      canCreate: () => this.props.quotableSelection !== false && this.props.role !== 'system',
      parameters: () => [
        this.props,
        this.emits
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Returns ARIA attributes for the message article element.
   *
   * Возвращает ARIA-атрибуты для элемента сообщения.
   * @returns ARIA attributes / ARIA-атрибуты
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.busy(this.isThinking() || this.isStreaming())
    }
  }

  /**
   * Returns root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria,
      ...(isFilled(this.props.id) ? { 'data-message-id': this.props.id } : {})
    }
  }

  /**
   * Returns dynamic status classes including computed align modifier.
   *
   * Возвращает динамические классы состояний, включая вычисленный модификатор align.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    const classes: ConstrClassObject = {
      [this.naming.getStatusClass('align', this.getAlign())]: true
    }

    return classes
  }

  /**
   * Returns scoped data passed into slots.
   *
   * Возвращает данные, передаваемые в слоты.
   * @returns slot data / данные слота
   */
  get slotData(): ChatMessageSlotData {
    return {
      id: this.props.id,
      role: this.getRole(),
      align: this.getAlign(),
      content: this.props.content,
      status: this.props.status,
      copied: this.callInstanceBoolean('copy', item => item.isCopied()),
      feedback: this.props.feedback
    }
  }

  /**
   * Checks whether message is actively streaming tokens.
   *
   * Проверяет, идёт ли сейчас потоковая генерация текста.
   * @returns true if status is streaming / true, если статус streaming
   */
  isStreaming(): boolean {
    return this.props.status === 'streaming'
  }

  /**
   * Checks whether this message is a system divider/event message.
   *
   * Проверяет, является ли сообщение системным событием или разделителем.
   * @returns true if role is system / true, если роль system
   */
  isSystem(): boolean {
    return this.getRole() === 'system'
  }

  /**
   * Checks whether message is in thinking/typing loading state.
   *
   * Проверяет, находится ли сообщение в состоянии размышления/набора.
   * @returns true if status is thinking / true, если статус thinking
   */
  isThinking(): boolean {
    return this.props.status === 'thinking'
  }

  /**
   * Checks whether the avatar area should be shown.
   *
   * Проверяет, нужно ли отображать область аватара.
   * @returns true if avatar prop or slot is provided and message is not system / true при наличии аватара
   */
  hasAvatar(): boolean {
    if (this.isSystem()) {
      return false
    }

    return Boolean(this.props.avatar || this.slots?.avatar)
  }

  /**
   * Checks whether the message bubble renders with a filled background surface.
   *
   * Проверяет, отображается ли пузырь сообщения с заполненным фоном.
   * @returns true when bubble has background surface / true, если у пузыря есть фон
   */
  hasBubbleBackground(): boolean {
    return this.props.layout !== 'feed' || this.getRole() === 'user'
  }

  /**
   * Checks whether metadata header (author, badge, or meta timestamp) should be displayed.
   *
   * Проверяет, нужно ли отображать заголовок метаданных (автор, бейдж, время).
   * @returns true if meta header should render / true, если метаданные нужно отобразить
   */
  hasMeta(): boolean {
    if (this.isSystem() || this.props.grouped) {
      return false
    }

    return Boolean(
      this.slots?.meta
      || isFilled(this.props.authorName)
      || isFilled(this.props.authorBadge)
      || (isFilled(this.props.time) && this.getTimePlacement() === 'meta')
    )
  }

  /**
   * Resolves effective message alignment (explicit prop or derived from role).
   *
   * Возвращает действующее выравнивание сообщения (явный проп или производное от роли).
   * @returns align / выравнивание
   */
  getAlign(): ChatMessageAlign {
    if (this.props.align) {
      return this.props.align
    }

    const role = this.getRole()

    if (role === 'user') {
      return 'outgoing'
    }

    if (role === 'system') {
      return 'center'
    }

    return 'incoming'
  }

  /**
   * Resolves delivery status symbol or text for operator mode.
   *
   * Возвращает символ или текст статуса доставки для режима оператора.
   * @returns delivery indicator string or undefined / индикатор статуса доставки или undefined
   */
  getDeliveryLabel(): string | undefined {
    switch (this.props.status) {
      case 'sending':
        return '…'
      case 'sent':
        return '✓'
      case 'delivered':
      case 'read':
        return '✓✓'
      case 'error':
        return this.i('text').error ?? '!'
      default:
        return undefined
    }
  }

  /**
   * Resolves effective message role.
   *
   * Возвращает действующую роль сообщения.
   * @returns role / роль
   */
  getRole(): ChatMessageRole {
    return this.props.role ?? 'assistant'
  }

  /**
   * Returns skeleton background class when `isSkeleton` is enabled.
   *
   * Возвращает класс фона скелетона при включённом `isSkeleton`.
   * @returns background skeleton class / имя класса фона скелетона
   */
  getSkeletonBackgroundClass(): string {
    if (!this.props.isSkeleton) {
      return ''
    }

    return this.callInstance('skeleton', item => item.classesSkeleton.classBackground, '')
  }

  /**
   * Returns skeleton primary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс основного текста скелетона при включённом `isSkeleton`.
   * @returns primary text skeleton class / имя класса основного текста скелетона
   */
  getSkeletonTextClass(): string {
    if (!this.props.isSkeleton) {
      return ''
    }

    return this.callInstance('skeleton', item => item.classesSkeleton.classText, '')
  }

  /**
   * Returns skeleton secondary text class when `isSkeleton` is enabled.
   *
   * Возвращает класс вторичного текста скелетона при включённом `isSkeleton`.
   * @returns secondary text skeleton class / имя класса вторичного текста скелетона
   */
  getSkeletonTextVariantClass(): string {
    if (!this.props.isSkeleton) {
      return ''
    }

    return this.callInstance('skeleton', item => item.classesSkeleton.classTextVariant, '')
  }

  /**
   * Resolves where the timestamp is rendered (`meta` or `footer`).
   *
   * Определяет расположение метки времени (`meta` или `footer`).
   * @returns time placement / расположение времени
   */
  getTimePlacement(): ChatMessageTimePlacement {
    if (this.props.timePlacement) {
      return this.props.timePlacement
    }

    const hasFooterActions = this.i('actions').getList().length > 0 || Boolean(this.slots?.actions)

    return hasFooterActions ? 'footer' : 'meta'
  }
}
