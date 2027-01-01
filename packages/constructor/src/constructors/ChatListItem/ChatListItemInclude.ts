import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ChatListItemPropsInclude } from './basicTypes'
import type { ChatListItemProps } from './props'
import type { ChatListItemExpose, ChatListItemSlots } from './types'

/**
 * Embeds ChatListItem rows inside a parent list.
 *
 * Подключает строки ChatListItem внутри родительского списка.
 */
export class ChatListItemInclude extends ComponentIncludeAbstract<
  ChatListItemPropsInclude,
  ChatListItemProps,
  ChatListItemExpose,
  ChatListItemSlots
> {
  /** Rows do not share one element ref / Строки не делят одну ссылку на элемент */
  protected override readonly hasInitElement = false
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'chatListItem'
  /** Property name with shared row attributes / Имя свойства с общими атрибутами строк */
  protected override readonly propsAttrsName = 'itemAttrs'
}
