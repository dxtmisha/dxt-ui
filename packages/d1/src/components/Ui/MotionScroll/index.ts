import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MotionScrollEmits, MotionScrollSlots } from '@dxtmisha/constructor/MotionScroll'

import item from './D1MotionScroll.vue'

import type { MotionScrollProps } from './props'
export type { MotionScrollProps } from './props'

export const D1MotionScroll: DefineSetupFnComponent<
  MotionScrollProps,
  ShortEmitsToObject<MotionScrollEmits>,
  SlotsType<MotionScrollSlots>
> = item
