import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CarouselEmits, CarouselSlots } from '@dxtmisha/constructor/Carousel'

import item from './D1Carousel.vue'

import type { CarouselProps } from './props'
export type { CarouselProps } from './props'

export const D1Carousel: DefineSetupFnComponent<
  CarouselProps,
  ShortEmitsToObject<CarouselEmits>,
  SlotsType<CarouselSlots>
> = item
