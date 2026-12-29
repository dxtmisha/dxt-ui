import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { StepsEmits, StepsSlots } from '@dxtmisha/constructor/Steps'

import item from './D1Steps.vue'

import type { StepsProps } from './props'
export type { StepsProps } from './props'

export const D1Steps: DefineSetupFnComponent<
  StepsProps,
  ShortEmitsToObject<StepsEmits>,
  SlotsType<StepsSlots>
> = item
