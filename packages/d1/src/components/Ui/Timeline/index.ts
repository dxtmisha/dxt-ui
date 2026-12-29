import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { TimelineEmits, TimelineSlots } from '@dxtmisha/constructor/Timeline'

import item from './D1Timeline.vue'

import type { TimelineProps } from './props'
export type { TimelineProps } from './props'

export const D1Timeline: DefineSetupFnComponent<
  TimelineProps,
  ShortEmitsToObject<TimelineEmits>,
  SlotsType<TimelineSlots>
> = item
