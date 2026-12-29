import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartTreemapSimpleEmits, ChartTreemapSimpleSlots } from '@dxtmisha/constructor/ChartTreemapSimple'

import item from './D1ChartTreemapSimple.vue'

import type { ChartTreemapSimpleProps } from './props'
export type { ChartTreemapSimpleProps } from './props'

export const D1ChartTreemapSimple: DefineSetupFnComponent<
  ChartTreemapSimpleProps,
  ShortEmitsToObject<ChartTreemapSimpleEmits>,
  SlotsType<ChartTreemapSimpleSlots>
> = item
