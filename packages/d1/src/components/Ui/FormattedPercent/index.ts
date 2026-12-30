import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedPercentEmits, FormattedPercentSlots } from '@dxtmisha/constructor/FormattedPercent'

import item from './D1FormattedPercent.vue'

import type { FormattedPercentProps } from './props'
export type { FormattedPercentProps } from './props'

export const D1FormattedPercent: DefineSetupFnComponent<
  FormattedPercentProps,
  ShortEmitsToObject<FormattedPercentEmits>,
  SlotsType<FormattedPercentSlots>
> = item
