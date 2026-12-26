import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartGridEmits, ChartGridSlots } from '@dxtmisha/constructor/ChartGrid'

import item from './D1ChartGrid.vue'

import type { ChartGridProps } from './props'
export type { ChartGridProps } from './props'

export const D1ChartGrid: DefineSetupFnComponent<
  ChartGridProps,
  ShortEmitsToObject<ChartGridEmits>,
  SlotsType<ChartGridSlots>
> = item
