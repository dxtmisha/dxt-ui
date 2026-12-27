import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CalendarSelectEmits, CalendarSelectSlots } from '@dxtmisha/constructor/CalendarSelect'

import item from './D1CalendarSelect.vue'

import type { CalendarSelectProps } from './props'
export type { CalendarSelectProps } from './props'

export const D1CalendarSelect: DefineSetupFnComponent<
  CalendarSelectProps,
  ShortEmitsToObject<CalendarSelectEmits>,
  SlotsType<CalendarSelectSlots>
> = item
