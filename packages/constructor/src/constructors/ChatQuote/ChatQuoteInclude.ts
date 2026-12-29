// ai-none

import { isFilled } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ChatQuotePropsInclude } from './basicTypes'
import type { ChatQuotePropsBasic } from './props'
import type { ChatQuoteExpose, ChatQuoteSlots } from './types'

/**
 * Inclusion adapter for embedding ChatQuote inside parent constructors such as ChatMessage and ChatComposer.
 *
 * Адаптер включения для встраивания ChatQuote в родительские конструкторы (ChatMessage, ChatComposer).
 */
export class ChatQuoteInclude extends ComponentIncludeAbstract<
  ChatQuotePropsInclude,
  ChatQuotePropsBasic,
  ChatQuoteExpose,
  ChatQuoteSlots
> {
  /** Whether to initialize element ref on child / Инициализировать ли ref элемента у дочернего компонента */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'chatQuote'

  /** Property name for forwarding attributes / Имя свойства для передачи атрибутов */
  protected override readonly propsAttrsName = 'chatQuoteAttrs'

  /**
   * Checks whether the quote should be rendered.
   *
   * Проверяет, должна ли отображаться цитата.
   * @returns true if quote text is present / true, если текст цитаты задан
   */
  override get is(): boolean {
    return isFilled(this.binds.value.text)
  }
}
