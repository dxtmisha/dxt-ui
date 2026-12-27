import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarEventEmits, CalendarEventSlots } from '@dxtmisha/constructor/CalendarEvent'

import item from './D1CalendarEvent.vue'

import type { CalendarEventProps } from './props'
export type { CalendarEventProps } from './props'

export const D1CalendarEvent: DefineSetupFnComponent<
  CalendarEventProps,
  ShortEmitsToObject<CalendarEventEmits>,
  SlotsType<CalendarEventSlots>
> = item
