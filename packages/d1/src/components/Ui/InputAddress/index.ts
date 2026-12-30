import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { InputAddressEmits, InputAddressSlots } from '@dxtmisha/constructor/InputAddress'

import item from './D1InputAddress.vue'

import type { InputAddressProps } from './props'
export type { InputAddressProps } from './props'

export const D1InputAddress: DefineSetupFnComponent<
  InputAddressProps,
  ShortEmitsToObject<InputAddressEmits>,
  SlotsType<InputAddressSlots>
> = item
