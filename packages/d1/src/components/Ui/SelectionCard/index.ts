import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { SelectionCardEmits, SelectionCardSlots } from '@dxtmisha/constructor/SelectionCard'

import item from './D1SelectionCard.vue'

import type { SelectionCardProps } from './props'
export type { SelectionCardProps } from './props'

export const D1SelectionCard: DefineSetupFnComponent<
  SelectionCardProps,
  ShortEmitsToObject<SelectionCardEmits>,
  SlotsType<SelectionCardSlots>
> = item
