import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { InputCountryEmits, InputCountrySlots } from '@dxtmisha/constructor/InputCountry'

import item from './D1InputCountry.vue'

import type { InputCountryProps } from './props'
export type { InputCountryProps } from './props'

export const D1InputCountry: DefineSetupFnComponent<
  InputCountryProps,
  ShortEmitsToObject<InputCountryEmits>,
  SlotsType<InputCountrySlots>
> = item
