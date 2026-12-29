import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ResultEmits, ResultSlots } from '@dxtmisha/constructor/Result'

import item from './D1Result.vue'

import type { ResultProps } from './props'
export type { ResultProps } from './props'

export const D1Result: DefineSetupFnComponent<
  ResultProps,
  ShortEmitsToObject<ResultEmits>,
  SlotsType<ResultSlots>
> = item
