import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarBoardMonthEmits, CalendarBoardMonthSlots } from '@dxtmisha/constructor/CalendarBoardMonth'

import item from './D1CalendarBoardMonth.vue'

import type { CalendarBoardMonthProps } from './props'
export type { CalendarBoardMonthProps } from './props'

export const D1CalendarBoardMonth: DefineSetupFnComponent<
  CalendarBoardMonthProps,
  ShortEmitsToObject<CalendarBoardMonthEmits>,
  SlotsType<CalendarBoardMonthSlots>
> = item
