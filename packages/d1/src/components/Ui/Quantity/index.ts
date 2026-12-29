import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { QuantityEmits, QuantitySlots } from '@dxtmisha/constructor/Quantity'

import item from './D1Quantity.vue'

import type { QuantityProps } from './props'
export type { QuantityProps } from './props'

export const D1Quantity: DefineSetupFnComponent<
  QuantityProps,
  ShortEmitsToObject<QuantityEmits>,
  SlotsType<QuantitySlots>
> = item
