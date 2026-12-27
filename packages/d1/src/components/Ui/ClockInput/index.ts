import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ClockInputEmits, ClockInputSlots } from '@dxtmisha/constructor/ClockInput'

import item from './D1ClockInput.vue'

import type { ClockInputProps } from './props'
export type { ClockInputProps } from './props'

export const D1ClockInput: DefineSetupFnComponent<
  ClockInputProps,
  ShortEmitsToObject<ClockInputEmits>,
  SlotsType<ClockInputSlots>
> = item
