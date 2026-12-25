import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { MotionFadeEmits, MotionFadeSlots } from '@dxtmisha/constructor/MotionFade'

import item from './D1MotionFade.vue'

import type { MotionFadeProps } from './props'
export type { MotionFadeProps } from './props'

export const D1MotionFade: DefineSetupFnComponent<
  MotionFadeProps,
  ShortEmitsToObject<MotionFadeEmits>,
  SlotsType<MotionFadeSlots>
> = item
