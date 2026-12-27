import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarBoardEmits, CalendarBoardSlots } from '@dxtmisha/constructor/CalendarBoard'

import item from './D1CalendarBoard.vue'

import type { CalendarBoardProps } from './props'
export type { CalendarBoardProps } from './props'

export const D1CalendarBoard: DefineSetupFnComponent<
  CalendarBoardProps,
  ShortEmitsToObject<CalendarBoardEmits>,
  SlotsType<CalendarBoardSlots>
> = item
