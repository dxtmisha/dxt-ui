import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { InputTimeEmits, InputTimeSlots } from '@dxtmisha/constructor/InputTime'

import item from './D1InputTime.vue'

import type { InputTimeProps } from './props'
export type { InputTimeProps } from './props'

export const D1InputTime: DefineSetupFnComponent<
  InputTimeProps,
  ShortEmitsToObject<InputTimeEmits>,
  SlotsType<InputTimeSlots>
> = item
