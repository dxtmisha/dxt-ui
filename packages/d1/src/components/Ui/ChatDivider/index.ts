import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatDividerEmits, ChatDividerSlots } from '@dxtmisha/constructor/ChatDivider'

import item from './D1ChatDivider.vue'

import type { ChatDividerProps } from './props'
export type { ChatDividerProps } from './props'

export const D1ChatDivider: DefineSetupFnComponent<
  ChatDividerProps,
  ShortEmitsToObject<ChatDividerEmits>,
  SlotsType<ChatDividerSlots>
> = item
