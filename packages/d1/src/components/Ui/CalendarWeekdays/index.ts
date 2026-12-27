import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarWeekdaysEmits, CalendarWeekdaysSlots } from '@dxtmisha/constructor/CalendarWeekdays'

import item from './D1CalendarWeekdays.vue'

import type { CalendarWeekdaysProps } from './props'
export type { CalendarWeekdaysProps } from './props'

export const D1CalendarWeekdays: DefineSetupFnComponent<
  CalendarWeekdaysProps,
  ShortEmitsToObject<CalendarWeekdaysEmits>,
  SlotsType<CalendarWeekdaysSlots>
> = item
