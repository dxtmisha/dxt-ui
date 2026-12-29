// ai-none

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ChatComposerPropsInclude } from './basicTypes'
import type { ChatComposerPropsBasic } from './props'
import type { ChatComposerExpose, ChatComposerSlots } from './types'

/**
 * Inclusion adapter for embedding ChatComposer inside Chat.
 *
 * Адаптер включения для встраивания ChatComposer внутрь Chat.
 */
export class ChatComposerInclude extends ComponentIncludeAbstract<
  ChatComposerPropsInclude,
  ChatComposerPropsBasic,
  ChatComposerExpose,
  ChatComposerSlots
> {
  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'chatComposer'

  /** Property name for forwarding attributes / Имя свойства для передачи атрибутов */
  protected override readonly propsAttrsName = 'chatComposerAttrs'

  /** Exposed methods proxied from embedded ChatComposer / Проксируемые методы встроенного ChatComposer */
  protected override readonly exposeItems = [
    { name: 'focus' },
    { name: 'blur' },
    { name: 'clear' },
    { name: 'openFilePicker' },
    { name: 'submit' },
    { name: 'getValue' }
  ]

  /**
   * Always ready when rendered by parent container.
   *
   * Всегда готов при отображении родительским контейнером.
   * @returns true / true
   */
  override get is(): boolean {
    return true
  }
}
