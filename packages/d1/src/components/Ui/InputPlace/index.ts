import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { InputPlaceEmits, InputPlaceSlots } from '@dxtmisha/constructor/InputPlace'

import item from './D1InputPlace.vue'

import type { InputPlaceProps } from './props'
export type { InputPlaceProps } from './props'

export const D1InputPlace: DefineSetupFnComponent<
  InputPlaceProps,
  ShortEmitsToObject<InputPlaceEmits>,
  SlotsType<InputPlaceSlots>
> = item
