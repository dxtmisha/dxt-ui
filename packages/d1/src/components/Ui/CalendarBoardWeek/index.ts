import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarBoardWeekEmits, CalendarBoardWeekSlots } from '@dxtmisha/constructor/CalendarBoardWeek'

import item from './D1CalendarBoardWeek.vue'

import type { CalendarBoardWeekProps } from './props'
export type { CalendarBoardWeekProps } from './props'

export const D1CalendarBoardWeek: DefineSetupFnComponent<
  CalendarBoardWeekProps,
  ShortEmitsToObject<CalendarBoardWeekEmits>,
  SlotsType<CalendarBoardWeekSlots>
> = item
