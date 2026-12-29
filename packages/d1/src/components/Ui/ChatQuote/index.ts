import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatQuoteEmits, ChatQuoteSlots } from '@dxtmisha/constructor/ChatQuote'

import item from './D1ChatQuote.vue'

import type { ChatQuoteProps } from './props'
export type { ChatQuoteProps } from './props'

export const D1ChatQuote: DefineSetupFnComponent<
  ChatQuoteProps,
  ShortEmitsToObject<ChatQuoteEmits>,
  SlotsType<ChatQuoteSlots>
> = item
