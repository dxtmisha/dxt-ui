import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FeatureCardEmits, FeatureCardSlots } from '@dxtmisha/constructor/FeatureCard'

import item from './D1FeatureCard.vue'

import type { FeatureCardProps } from './props'
export type { FeatureCardProps } from './props'

export const D1FeatureCard: DefineSetupFnComponent<
  FeatureCardProps,
  ShortEmitsToObject<FeatureCardEmits>,
  SlotsType<FeatureCardSlots>
> = item
