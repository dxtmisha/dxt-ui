import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'

import { IconInclude, IconLiteInclude } from '../Icon'
import { SkeletonInclude } from '../Skeleton'

import { ChatQuoteEvent } from './ChatQuoteEvent'
import { ChatQuoteText } from './ChatQuoteText'

import type { AriaList } from '../../types/ariaTypes'
import type { ChatQuoteSlotData } from './basicTypes'
import type { ChatQuoteProps } from './props'
import type {
  ChatQuoteComponents,
  ChatQuoteEmits,
  ChatQuoteSlots
} from './types'

/** ChatQuote dependency constructors type / Тип конструкторов зависимостей ChatQuote */
export type ChatQuoteConstructors = {
  /** Event handler constructor / Конструктор обработчика событий */
  event: typeof ChatQuoteEvent
  /** Quote marker icon include constructor / Конструктор включения иконки маркера цитаты */
  icon: typeof IconInclude
  /** Remove button icon include constructor / Конструктор включения иконки кнопки удаления */
  iconRemove: typeof IconLiteInclude
  /** Quote text normalizer constructor / Конструктор нормализатора текста цитаты */
  quoteText: typeof ChatQuoteText
  /** Skeleton include constructor / Конструктор включения скелетона */
  skeleton: typeof SkeletonInclude
  /** Text localization controller constructor / Конструктор контроллера локализации текста */
  text: typeof TextInclude
}

/**
 * ChatQuote orchestrator class managing quote presentation, clickable jump-to-message behavior,
 * optional remove trigger, and accessibility attributes.
 *
 * Класс-оркестратор ChatQuote для управления отображением цитаты, переходом к сообщению,
 * кнопкой удаления и атрибутами доступности.
 */
export class ChatQuote extends DesignLogicAbstract<
  HTMLDivElement,
  ChatQuoteComponents,
  ChatQuoteEmits,
  ChatQuoteSlots,
  ChatQuoteProps,
  ChatQuoteConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatQuoteConstructors> = {
    event: {
      item: ChatQuoteEvent,
      parameters: () => [
        this.props,
        () => this.i('quoteText'),
        this.emits
      ]
    },
    icon: {
      item: IconInclude,
      canCreate: () => this.hasIcon(),
      parameters: () => [
        () => ({
          icon: this.props.icon ?? this.props.iconQuote,
          iconAttrs: this.props.iconAttrs
        }),
        this.naming,
        this.components,
        () => ({
          disabled: this.props.disabled,
          ...AriaStaticInclude.hidden()
        })
      ]
    },
    iconRemove: {
      item: IconLiteInclude,
      canCreate: () => Boolean(this.props.removable && isFilled(this.props.iconRemove)),
      parameters: () => [
        () => ({ icon: isFilled(this.props.iconRemove) ? this.props.iconRemove : undefined }),
        this.naming,
        this.components
      ]
    },
    quoteText: {
      item: ChatQuoteText,
      parameters: () => [this.props]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Returns ARIA attributes for the root quote element.
   *
   * Возвращает ARIA-атрибуты для корневого элемента цитаты.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {}
  }

  /**
   * Returns bindings for the root quote element.
   *
   * Возвращает привязки для корневого элемента цитаты.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria,
      ...(isFilled(this.props.messageId) ? { 'data-message-id': this.props.messageId } : {})
    }
  }

  /**
   * Returns dynamic status classes for the root quote element.
   *
   * Возвращает динамические классы статусов для корневого элемента цитаты.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return this.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Returns scoped data passed into slots.
   *
   * Возвращает данные, передаваемые в слоты.
   * @returns slot data object / объект данных слота
   */
  get slotData(): ChatQuoteSlotData {
    return {
      item: this.i('quoteText').getItem(),
      displayText: this.i('quoteText').getDisplayText(),
      inline: Boolean(this.props.inline)
    }
  }

  /**
   * Checks whether a quote icon should be displayed.
   *
   * Проверяет, должна ли отображаться иконка цитаты.
   * @returns true if quote icon is configured / true, если иконка цитаты задана
   */
  hasIcon(): boolean {
    return isFilled(this.props.icon ?? this.props.iconQuote)
  }

  /**
   * Returns bindings for the interactive or static quote body element.
   *
   * Возвращает привязки для интерактивного или статического тела цитаты.
   * @returns body element bindings / привязки элемента тела
   */
  getBodyBinds(): ConstrBind {
    if (!this.props.clickable) {
      return {}
    }

    const displayText = this.i('quoteText').getDisplayText()
    const quotePrefix = this.i('text').quote
    const accessibleLabel = displayText && quotePrefix
      ? `${quotePrefix}: ${displayText}`
      : (displayText || quotePrefix)

    return {
      type: 'button',
      disabled: this.props.disabled || undefined,
      onClick: this.i('event').onClick,
      ...AriaStaticInclude.label(accessibleLabel)
    }
  }

  /**
   * Returns bindings for the remove trigger button.
   *
   * Возвращает привязки для кнопки удаления цитаты.
   * @returns remove button bindings / привязки кнопки удаления
   */
  getRemoveBinds(): ConstrBind {
    return {
      type: 'button',
      disabled: this.props.disabled || undefined,
      onClick: this.i('event').onRemove,
      ...AriaStaticInclude.label(this.i('text').removeQuote)
    }
  }
}
