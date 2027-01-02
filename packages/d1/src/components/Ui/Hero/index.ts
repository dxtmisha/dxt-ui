import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { HeroEmits, HeroSlots } from '@dxtmisha/constructor/Hero'

import item from './D1Hero.vue'

import type { HeroProps } from './props'
export type { HeroProps } from './props'

export const D1Hero: DefineSetupFnComponent<
  HeroProps,
  ShortEmitsToObject<HeroEmits>,
  SlotsType<HeroSlots>
> = item
