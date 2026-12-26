import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CarouselMultipleEmits, CarouselMultipleSlots } from '@dxtmisha/constructor/CarouselMultiple'

import item from './D1CarouselMultiple.vue'

import type { CarouselMultipleProps } from './props'
export type { CarouselMultipleProps } from './props'

export const D1CarouselMultiple: DefineSetupFnComponent<
  CarouselMultipleProps,
  ShortEmitsToObject<CarouselMultipleEmits>,
  SlotsType<CarouselMultipleSlots>
> = item
