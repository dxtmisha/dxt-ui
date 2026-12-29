import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarBoardDayEmits, CalendarBoardDaySlots } from '@dxtmisha/constructor/CalendarBoardDay'

import item from './D1CalendarBoardDay.vue'

import type { CalendarBoardDayProps } from './props'
export type { CalendarBoardDayProps } from './props'

export const D1CalendarBoardDay: DefineSetupFnComponent<
  CalendarBoardDayProps,
  ShortEmitsToObject<CalendarBoardDayEmits>,
  SlotsType<CalendarBoardDaySlots>
> = item
