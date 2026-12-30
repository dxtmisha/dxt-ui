import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { VideoEmits, VideoSlots } from '@dxtmisha/constructor/Video'

import item from './D1Video.vue'

import type { VideoProps } from './props'
export type { VideoProps } from './props'

export const D1Video: DefineSetupFnComponent<
  VideoProps,
  ShortEmitsToObject<VideoEmits>,
  SlotsType<VideoSlots>
> = item
