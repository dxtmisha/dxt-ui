import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { PriceEmits, PriceSlots } from '@dxtmisha/constructor/Price'

import item from './D1Price.vue'

import type { PriceProps } from './props'
export type { PriceProps } from './props'

export const D1Price: DefineSetupFnComponent<
  PriceProps,
  ShortEmitsToObject<PriceEmits>,
  SlotsType<PriceSlots>
> = item
