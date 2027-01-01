import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatListEmits, ChatListSlots } from '@dxtmisha/constructor/ChatList'

import item from './D1ChatList.vue'

import type { ChatListProps } from './props'
export type { ChatListProps } from './props'

export const D1ChatList: DefineSetupFnComponent<
  ChatListProps,
  ShortEmitsToObject<ChatListEmits>,
  SlotsType<ChatListSlots>
> = item
