import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatListItemEmits, ChatListItemSlots } from '@dxtmisha/constructor/ChatListItem'

import item from './D1ChatListItem.vue'

import type { ChatListItemProps } from './props'
export type { ChatListItemProps } from './props'

export const D1ChatListItem: DefineSetupFnComponent<
  ChatListItemProps,
  ShortEmitsToObject<ChatListItemEmits>,
  SlotsType<ChatListItemSlots>
> = item
