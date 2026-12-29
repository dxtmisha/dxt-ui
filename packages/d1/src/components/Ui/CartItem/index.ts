import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CartItemEmits, CartItemSlots } from '@dxtmisha/constructor/CartItem'

import item from './D1CartItem.vue'

import type { CartItemProps } from './props'
export type { CartItemProps } from './props'

export const D1CartItem: DefineSetupFnComponent<
  CartItemProps,
  ShortEmitsToObject<CartItemEmits>,
  SlotsType<CartItemSlots>
> = item
