import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarBoardViewsEmits, CalendarBoardViewsSlots } from '@dxtmisha/constructor/CalendarBoardViews'

import item from './D1CalendarBoardViews.vue'

import type { CalendarBoardViewsProps } from './props'
export type { CalendarBoardViewsProps } from './props'

export const D1CalendarBoardViews: DefineSetupFnComponent<
  CalendarBoardViewsProps,
  ShortEmitsToObject<CalendarBoardViewsEmits>,
  SlotsType<CalendarBoardViewsSlots>
> = item
