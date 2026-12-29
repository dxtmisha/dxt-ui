import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesBoxplotEmits, ChartSeriesBoxplotSlots } from '@dxtmisha/constructor/ChartSeriesBoxplot'

import item from './D1ChartSeriesBoxplot.vue'

import type { ChartSeriesBoxplotProps } from './props'
export type { ChartSeriesBoxplotProps } from './props'

export const D1ChartSeriesBoxplot: DefineSetupFnComponent<
  ChartSeriesBoxplotProps,
  ShortEmitsToObject<ChartSeriesBoxplotEmits>,
  SlotsType<ChartSeriesBoxplotSlots>
> = item
