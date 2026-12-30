import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedListEmits, FormattedListSlots } from '@dxtmisha/constructor/FormattedList'

import item from './D1FormattedList.vue'

import type { FormattedListProps } from './props'
export type { FormattedListProps } from './props'

export const D1FormattedList: DefineSetupFnComponent<
  FormattedListProps,
  ShortEmitsToObject<FormattedListEmits>,
  SlotsType<FormattedListSlots>
> = item
