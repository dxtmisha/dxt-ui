import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatEmits, ChatSlots } from '@dxtmisha/constructor/Chat'

import item from './D1Chat.vue'

import type { ChatProps } from './props'
export type { ChatProps } from './props'

export const D1Chat: DefineSetupFnComponent<
  ChatProps,
  ShortEmitsToObject<ChatEmits>,
  SlotsType<ChatSlots>
> = item
