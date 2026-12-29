import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { RatingEmits, RatingSlots } from '@dxtmisha/constructor/Rating'

import item from './D1Rating.vue'

import type { RatingProps } from './props'
export type { RatingProps } from './props'

export const D1Rating: DefineSetupFnComponent<
  RatingProps,
  ShortEmitsToObject<RatingEmits>,
  SlotsType<RatingSlots>
> = item
