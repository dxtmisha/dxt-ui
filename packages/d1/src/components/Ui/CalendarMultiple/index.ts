import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarMultipleEmits, CalendarMultipleSlots } from '@dxtmisha/constructor/CalendarMultiple'

import item from './D1CalendarMultiple.vue'

import type { CalendarMultipleProps } from './props'
export type { CalendarMultipleProps } from './props'

export const D1CalendarMultiple: DefineSetupFnComponent<
  CalendarMultipleProps,
  ShortEmitsToObject<CalendarMultipleEmits>,
  SlotsType<CalendarMultipleSlots>
> = item
