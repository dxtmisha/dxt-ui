import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarBoardYearEmits, CalendarBoardYearSlots } from '@dxtmisha/constructor/CalendarBoardYear'

import item from './D1CalendarBoardYear.vue'

import type { CalendarBoardYearProps } from './props'
export type { CalendarBoardYearProps } from './props'

export const D1CalendarBoardYear: DefineSetupFnComponent<
  CalendarBoardYearProps,
  ShortEmitsToObject<CalendarBoardYearEmits>,
  SlotsType<CalendarBoardYearSlots>
> = item
