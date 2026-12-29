import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesHeatmapEmits, ChartSeriesHeatmapSlots } from '@dxtmisha/constructor/ChartSeriesHeatmap'

import item from './D1ChartSeriesHeatmap.vue'

import type { ChartSeriesHeatmapProps } from './props'
export type { ChartSeriesHeatmapProps } from './props'

export const D1ChartSeriesHeatmap: DefineSetupFnComponent<
  ChartSeriesHeatmapProps,
  ShortEmitsToObject<ChartSeriesHeatmapEmits>,
  SlotsType<ChartSeriesHeatmapSlots>
> = item
