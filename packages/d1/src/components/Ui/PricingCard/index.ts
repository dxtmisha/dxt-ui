import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { PricingCardEmits, PricingCardSlots } from '@dxtmisha/constructor/PricingCard'

import item from './D1PricingCard.vue'

import type { PricingCardProps } from './props'
export type { PricingCardProps } from './props'

export const D1PricingCard: DefineSetupFnComponent<
  PricingCardProps,
  ShortEmitsToObject<PricingCardEmits>,
  SlotsType<PricingCardSlots>
> = item
