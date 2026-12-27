import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarBoardTimelineEmits, CalendarBoardTimelineSlots } from '@dxtmisha/constructor/CalendarBoardTimeline'

import item from './D1CalendarBoardTimeline.vue'

import type { CalendarBoardTimelineProps } from './props'
export type { CalendarBoardTimelineProps } from './props'

export const D1CalendarBoardTimeline: DefineSetupFnComponent<
  CalendarBoardTimelineProps,
  ShortEmitsToObject<CalendarBoardTimelineEmits>,
  SlotsType<CalendarBoardTimelineSlots>
> = item
