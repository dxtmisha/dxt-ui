import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarEmits, CalendarSlots } from '@dxtmisha/constructor/Calendar'

import item from './D1Calendar.vue'

import type { CalendarProps } from './props'
export type { CalendarProps } from './props'

export const D1Calendar: DefineSetupFnComponent<
  CalendarProps,
  ShortEmitsToObject<CalendarEmits>,
  SlotsType<CalendarSlots>
> = item
