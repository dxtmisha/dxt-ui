import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatMessageEmits, ChatMessageSlots } from '@dxtmisha/constructor/ChatMessage'

import item from './D1ChatMessage.vue'

import type { ChatMessageProps } from './props'
export type { ChatMessageProps } from './props'

export const D1ChatMessage: DefineSetupFnComponent<
  ChatMessageProps,
  ShortEmitsToObject<ChatMessageEmits>,
  SlotsType<ChatMessageSlots>
> = item
