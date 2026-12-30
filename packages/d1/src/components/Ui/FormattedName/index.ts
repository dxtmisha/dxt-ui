import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedNameEmits, FormattedNameSlots } from '@dxtmisha/constructor/FormattedName'

import item from './D1FormattedName.vue'

import type { FormattedNameProps } from './props'
export type { FormattedNameProps } from './props'

export const D1FormattedName: DefineSetupFnComponent<
  FormattedNameProps,
  ShortEmitsToObject<FormattedNameEmits>,
  SlotsType<FormattedNameSlots>
> = item
