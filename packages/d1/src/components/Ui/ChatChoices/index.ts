import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatChoicesEmits, ChatChoicesSlots } from '@dxtmisha/constructor/ChatChoices'

import item from './D1ChatChoices.vue'

import type { ChatChoicesProps } from './props'
export type { ChatChoicesProps } from './props'

export const D1ChatChoices: DefineSetupFnComponent<
  ChatChoicesProps,
  ShortEmitsToObject<ChatChoicesEmits>,
  SlotsType<ChatChoicesSlots>
> = item
