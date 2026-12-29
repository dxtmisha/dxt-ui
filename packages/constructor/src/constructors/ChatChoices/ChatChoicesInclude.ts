// ai-none

import { isFilled } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ChatChoicesPropsInclude } from './basicTypes'
import type { ChatChoicesPropsBasic } from './props'
import type { ChatChoicesExpose, ChatChoicesSlots } from './types'

/**
 * Inclusion adapter for embedding ChatChoices inside parent constructors such as ChatMessage.
 *
 * Адаптер включения для встраивания ChatChoices в родительские конструкторы (например, ChatMessage).
 */
export class ChatChoicesInclude extends ComponentIncludeAbstract<
  ChatChoicesPropsInclude,
  ChatChoicesPropsBasic,
  ChatChoicesExpose,
  ChatChoicesSlots
> {
  /** Whether to initialize element ref on child / Инициализировать ли ref элемента у дочернего компонента */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'chatChoices'

  /** Property name for forwarding attributes / Имя свойства для передачи атрибутов */
  protected override readonly propsAttrsName = 'chatChoicesAttrs'

  /**
   * Checks whether choices should be rendered.
   *
   * Проверяет, должен ли отображаться блок выбора ответов.
   * @returns true if options or question are present / true, если заданы варианты или вопрос
   */
  override get is(): boolean {
    const binds = this.binds.value

    return Boolean(
      (binds.options && binds.options.length > 0)
      || isFilled(binds.question)
    )
  }
}
