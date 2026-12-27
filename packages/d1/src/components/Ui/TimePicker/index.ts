import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { TimePickerEmits, TimePickerSlots } from '@dxtmisha/constructor/TimePicker'

import item from './D1TimePicker.vue'

import type { TimePickerProps } from './props'
export type { TimePickerProps } from './props'

export const D1TimePicker: DefineSetupFnComponent<
  TimePickerProps,
  ShortEmitsToObject<TimePickerEmits>,
  SlotsType<TimePickerSlots>
> = item
