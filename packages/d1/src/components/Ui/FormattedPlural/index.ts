import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedPluralEmits, FormattedPluralSlots } from '@dxtmisha/constructor/FormattedPlural'

import item from './D1FormattedPlural.vue'

import type { FormattedPluralProps } from './props'
export type { FormattedPluralProps } from './props'

export const D1FormattedPlural: DefineSetupFnComponent<
  FormattedPluralProps,
  ShortEmitsToObject<FormattedPluralEmits>,
  SlotsType<FormattedPluralSlots>
> = item
