import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartReferenceLineEmits, ChartReferenceLineSlots } from '@dxtmisha/constructor/ChartReferenceLine'

import item from './D1ChartReferenceLine.vue'

import type { ChartReferenceLineProps } from './props'
export type { ChartReferenceLineProps } from './props'

export const D1ChartReferenceLine: DefineSetupFnComponent<
  ChartReferenceLineProps,
  ShortEmitsToObject<ChartReferenceLineEmits>,
  SlotsType<ChartReferenceLineSlots>
> = item
