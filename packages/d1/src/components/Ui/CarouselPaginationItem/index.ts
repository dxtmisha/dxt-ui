import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CarouselPaginationItemEmits, CarouselPaginationItemSlots } from '@dxtmisha/constructor/CarouselPaginationItem'

import item from './D1CarouselPaginationItem.vue'

import type { CarouselPaginationItemProps } from './props'
export type { CarouselPaginationItemProps } from './props'

export const D1CarouselPaginationItem: DefineSetupFnComponent<
  CarouselPaginationItemProps,
  ShortEmitsToObject<CarouselPaginationItemEmits>,
  SlotsType<CarouselPaginationItemSlots>
> = item
