import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarItemEmits, CalendarItemSlots } from '@dxtmisha/constructor/CalendarItem'

import item from './D1CalendarItem.vue'

import type { CalendarItemProps } from './props'
export type { CalendarItemProps } from './props'

export const D1CalendarItem: DefineSetupFnComponent<
  CalendarItemProps,
  ShortEmitsToObject<CalendarItemEmits>,
  SlotsType<CalendarItemSlots>
> = item
