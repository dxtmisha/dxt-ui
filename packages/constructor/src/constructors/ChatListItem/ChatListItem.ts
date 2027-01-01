import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { TextInclude } from '../../classes/TextInclude'
import { SkeletonInclude } from '../Skeleton'

import type { ChatListItemSlotData } from './basicTypes'
import type { ChatListItemProps } from './props'
import type {
  ChatListItemComponents,
  ChatListItemEmits,
  ChatListItemSlots
} from './types'

/** ChatListItem dependency constructors type / Тип конструкторов зависимостей ChatListItem */
export type ChatListItemConstructors = {
  /** Activity status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Click and link handler constructor / Конструктор обработчика кликов и ссылок */
  event: typeof EventClickInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * ChatListItem orchestrator class for one conversation row: a button, or a link when an address is set.
 *
 * Класс-оркестратор ChatListItem для одной строки диалога: кнопка или ссылка, если задан адрес.
 */
export class ChatListItem extends DesignLogicAbstract<
  HTMLElement,
  ChatListItemComponents,
  ChatListItemEmits,
  ChatListItemSlots,
  ChatListItemProps,
  ChatListItemConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatListItemConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classBackground']),
    text: TextInclude.getConstrItem(this.props)
  }

  /**
   * Returns the tag of the root element.
   *
   * Возвращает тег корневого элемента.
   * @returns tag name / название тега
   */
  get tag(): 'a' | 'button' {
    return isFilled(this.props.href) || isFilled(this.props.to) ? 'a' : 'button'
  }

  /**
   * Returns the root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const isLink = this.tag === 'a'
    const disabled = Boolean(this.props.disabled)

    return {
      ...(isLink ? this.i('event').href : { type: 'button', disabled: disabled || undefined }),
      ...(isLink && disabled ? { ...AriaStaticInclude.disabled(true), tabindex: '-1' } : {}),
      ...(this.props.selected ? AriaStaticInclude.current(isLink ? 'page' : 'true') : {}),
      onClick: this.i('event').onClick
    }
  }

  /**
   * Returns dynamic status classes.
   *
   * Возвращает динамические классы статусов.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('unread')]: this.getUnread() > 0,
      [this.naming.getStatusClass('typing')]: Boolean(this.props.typing),
      ...this.callInstance('skeleton', item => item.classes, {})
    }
  }

  /**
   * Returns data passed to the slots.
   *
   * Возвращает данные, передаваемые в слоты.
   * @returns slot data / данные слотов
   */
  get slotData(): ChatListItemSlotData {
    return {
      id: this.props.id,
      name: this.props.name,
      message: this.props.message,
      time: this.props.time,
      unread: this.getUnread(),
      selected: Boolean(this.props.selected)
    }
  }

  /**
   * Returns the preview line: the typing text or the last message.
   *
   * Возвращает строку превью: текст о наборе или последнее сообщение.
   * @returns preview text / текст превью
   */
  getPreview(): string | undefined {
    return this.props.typing ? this.i('text').chatTyping : this.props.message
  }

  /**
   * Returns the number of unread messages.
   *
   * Возвращает количество непрочитанных сообщений.
   * @returns unread count, not less than zero / количество, не меньше нуля
   */
  getUnread(): number {
    return Math.max(this.props.unread ?? 0, 0)
  }

  /**
   * Returns the text read by screen readers next to the unread counter.
   *
   * Возвращает текст, который экранный диктор читает рядом со счётчиком непрочитанных.
   * @returns status text / текст статуса
   */
  getUnreadText(): string | undefined {
    return this.i('text').unread
  }
}
