import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { TextInclude } from '../../classes/TextInclude'
import { ChatListItemInclude } from '../ChatListItem'

import type { ChatListData } from './basicTypes'
import type { ChatListProps } from './props'
import type {
  ChatListComponents,
  ChatListEmits,
  ChatListSlots
} from './types'

/** ChatList dependency constructors type / Тип конструкторов зависимостей ChatList */
export type ChatListConstructors = {
  /** Row include constructor / Конструктор подключения строк */
  list: typeof ChatListItemInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * ChatList orchestrator class for the list of conversations and the selected one.
 *
 * Класс-оркестратор ChatList для списка диалогов и выбранного диалога.
 */
export class ChatList extends DesignLogicAbstract<
  HTMLDivElement,
  ChatListComponents,
  ChatListEmits,
  ChatListSlots,
  ChatListProps,
  ChatListConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatListConstructors> = {
    list: {
      item: ChatListItemInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: TextInclude.getConstrItem(this.props)
  }

  /**
   * Returns the text of the empty state.
   *
   * Возвращает текст пустого состояния.
   * @returns empty text / текст пустого списка
   */
  getEmptyText(): string | undefined {
    return this.i('text').chatEmpty
  }

  /**
   * Returns the properties of one row.
   *
   * Возвращает свойства одной строки.
   * @param item conversation data / данные диалога
   * @returns row properties / свойства строки
   */
  getItemBinds(item: ChatListData): ConstrBind {
    return {
      ...item,
      selected: this.props.selected !== undefined && item.id === this.props.selected,
      onClick: () => this.onSelect(item),
      // A row with a router address reports clickTo instead of click
      onClickTo: () => this.onSelect(item)
    }
  }

  /**
   * Selects a conversation.
   *
   * Выбирает диалог.
   * @param item conversation data / данные диалога
   */
  readonly onSelect = (item: ChatListData): void => {
    if (item.disabled) {
      return
    }

    this.emits?.('select', item.id, item)

    if (item.id !== this.props.selected) {
      this.emits?.('update:selected', item.id)
    }
  }
}
