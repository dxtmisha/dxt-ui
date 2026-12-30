import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedPhoneEmits, FormattedPhoneSlots } from '@dxtmisha/constructor/FormattedPhone'

import item from './D1FormattedPhone.vue'

import type { FormattedPhoneProps } from './props'
export type { FormattedPhoneProps } from './props'

export const D1FormattedPhone: DefineSetupFnComponent<
  FormattedPhoneProps,
  ShortEmitsToObject<FormattedPhoneEmits>,
  SlotsType<FormattedPhoneSlots>
> = item
