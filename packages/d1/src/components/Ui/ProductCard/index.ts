import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ProductCardEmits, ProductCardSlots } from '@dxtmisha/constructor/ProductCard'

import item from './D1ProductCard.vue'

import type { ProductCardProps } from './props'
export type { ProductCardProps } from './props'

export const D1ProductCard: DefineSetupFnComponent<
  ProductCardProps,
  ShortEmitsToObject<ProductCardEmits>,
  SlotsType<ProductCardSlots>
> = item
