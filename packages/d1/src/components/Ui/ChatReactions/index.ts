import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatReactionsEmits, ChatReactionsSlots } from '@dxtmisha/constructor/ChatReactions'

import item from './D1ChatReactions.vue'

import type { ChatReactionsProps } from './props'
export type { ChatReactionsProps } from './props'

export const D1ChatReactions: DefineSetupFnComponent<
  ChatReactionsProps,
  ShortEmitsToObject<ChatReactionsEmits>,
  SlotsType<ChatReactionsSlots>
> = item
