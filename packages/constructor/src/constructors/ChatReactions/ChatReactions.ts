import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'

import type { ChatReactionItem } from './basicTypes'
import type { ChatReactionsProps } from './props'
import type {
  ChatReactionsComponents,
  ChatReactionsEmits,
  ChatReactionsSlots
} from './types'

/** ChatReactions dependency constructors type / Тип конструкторов зависимостей ChatReactions */
export type ChatReactionsConstructors = {
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * ChatReactions orchestrator class managing emoji reactions with counters.
 * The component does not change the list itself: the parent updates it after `select`.
 *
 * Класс-оркестратор ChatReactions для эмодзи-реакций со счётчиками.
 * Компонент сам не меняет список: родитель обновляет его после события `select`.
 */
export class ChatReactions extends DesignLogicAbstract<
  HTMLDivElement,
  ChatReactionsComponents,
  ChatReactionsEmits,
  ChatReactionsSlots,
  ChatReactionsProps,
  ChatReactionsConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatReactionsConstructors> = {
    text: TextInclude.getConstrItem(this.props)
  }

  /**
   * Returns the root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.props.ariaLabel)
    }
  }

  /**
   * Returns the reactions that have to be shown.
   *
   * Возвращает реакции, которые нужно показать.
   * @returns visible reactions / видимые реакции
   */
  getList(): ChatReactionItem[] {
    return (this.props.list ?? []).filter(item => isFilled(item.value) && item.count !== 0)
  }

  /**
   * Returns the properties of one reaction chip.
   *
   * Возвращает свойства чипа одной реакции.
   * @param item reaction data / данные реакции
   * @returns chip properties / свойства чипа
   */
  getItemBinds(item: ChatReactionItem): ConstrBind {
    const selected = Boolean(item.selected)

    return {
      label: item.count === undefined ? item.value : `${item.value} ${item.count}`,
      selected,
      disabled: this.props.disabled,
      title: item.title,
      onClick: () => this.onSelect(item),
      ...AriaStaticInclude.pressed(selected)
    }
  }

  /**
   * Returns the properties of the add button.
   *
   * Возвращает свойства кнопки добавления.
   * @returns button properties / свойства кнопки
   */
  getAddBinds(): ConstrBind {
    return {
      type: 'button',
      icon: this.props.iconAdd,
      disabled: this.props.disabled,
      onClick: this.onAdd,
      ...AriaStaticInclude.label(this.i('text').addReaction)
    }
  }

  /**
   * Requests to add a reaction.
   *
   * Запрашивает добавление реакции.
   * @param event native mouse event / нативное событие мыши
   */
  readonly onAdd = (event: MouseEvent): void => {
    if (!this.props.disabled) {
      this.emits?.('add', event)
    }
  }

  /**
   * Requests to toggle a reaction.
   *
   * Запрашивает переключение реакции.
   * @param item reaction data / данные реакции
   */
  readonly onSelect = (item: ChatReactionItem): void => {
    if (!this.props.disabled) {
      this.emits?.('select', item.value, !item.selected)
    }
  }
}
