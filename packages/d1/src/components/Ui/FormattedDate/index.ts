import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedDateEmits, FormattedDateSlots } from '@dxtmisha/constructor/FormattedDate'

import item from './D1FormattedDate.vue'

import type { FormattedDateProps } from './props'
export type { FormattedDateProps } from './props'

export const D1FormattedDate: DefineSetupFnComponent<
  FormattedDateProps,
  ShortEmitsToObject<FormattedDateEmits>,
  SlotsType<FormattedDateSlots>
> = item
