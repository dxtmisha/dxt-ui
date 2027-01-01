import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'

import type { ChatDividerSlotData } from './basicTypes'
import type { ChatDividerProps } from './props'
import type {
  ChatDividerComponents,
  ChatDividerEmits,
  ChatDividerSlots
} from './types'

/** ChatDivider dependency constructors type / Тип конструкторов зависимостей ChatDivider */
export type ChatDividerConstructors = {
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * ChatDivider orchestrator class separating messages by date or marking where unread messages begin.
 *
 * Класс-оркестратор ChatDivider, разделяющий сообщения по датам или отмечающий начало непрочитанных.
 */
export class ChatDivider extends DesignLogicAbstract<
  HTMLDivElement,
  ChatDividerComponents,
  ChatDividerEmits,
  ChatDividerSlots,
  ChatDividerProps,
  ChatDividerConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatDividerConstructors> = {
    text: TextInclude.getConstrItem(this.props)
  }

  /**
   * Returns the root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    // A separator hides its children from screen readers, so slot content without a label stays plain
    if (this.slots?.default && !this.getLabel()) {
      return {}
    }

    return {
      ...AriaStaticInclude.role('separator'),
      ...AriaStaticInclude.label(this.getLabel())
    }
  }

  /**
   * Returns data passed to the slot.
   *
   * Возвращает данные, передаваемые в слот.
   * @returns slot data / данные слота
   */
  get slotData(): ChatDividerSlotData {
    return {
      label: this.getLabel()
    }
  }

  /**
   * Returns the visible label. The unread divider has a default one.
   *
   * Возвращает видимую подпись. У разделителя непрочитанных есть подпись по умолчанию.
   * @returns label or undefined / подпись или undefined
   */
  getLabel(): string | undefined {
    if (isFilled(this.props.label)) {
      return this.props.label
    }

    return this.props.type === 'unread' ? this.i('text').unreadMessages : undefined
  }
}
