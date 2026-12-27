import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { InputDateEmits, InputDateSlots } from '@dxtmisha/constructor/InputDate'

import item from './D1InputDate.vue'

import type { InputDateProps } from './props'
export type { InputDateProps } from './props'

export const D1InputDate: DefineSetupFnComponent<
  InputDateProps,
  ShortEmitsToObject<InputDateEmits>,
  SlotsType<InputDateSlots>
> = item
