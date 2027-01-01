import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { QuoteEmits, QuoteSlots } from '@dxtmisha/constructor/Quote'

import item from './D1Quote.vue'

import type { QuoteProps } from './props'
export type { QuoteProps } from './props'

export const D1Quote: DefineSetupFnComponent<
  QuoteProps,
  ShortEmitsToObject<QuoteEmits>,
  SlotsType<QuoteSlots>
> = item
