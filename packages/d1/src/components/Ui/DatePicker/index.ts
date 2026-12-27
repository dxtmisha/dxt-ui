import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { DatePickerEmits, DatePickerSlots } from '@dxtmisha/constructor/DatePicker'

import item from './D1DatePicker.vue'

import type { DatePickerProps } from './props'
export type { DatePickerProps } from './props'

export const D1DatePicker: DefineSetupFnComponent<
  DatePickerProps,
  ShortEmitsToObject<DatePickerEmits>,
  SlotsType<DatePickerSlots>
> = item
