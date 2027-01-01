import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { TickerEmits, TickerSlots } from '@dxtmisha/constructor/Ticker'

import item from './D1Ticker.vue'

import type { TickerProps } from './props'
export type { TickerProps } from './props'

export const D1Ticker: DefineSetupFnComponent<
  TickerProps,
  ShortEmitsToObject<TickerEmits>,
  SlotsType<TickerSlots>
> = item
