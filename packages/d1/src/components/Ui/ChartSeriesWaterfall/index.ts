import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesWaterfallEmits, ChartSeriesWaterfallSlots } from '@dxtmisha/constructor/ChartSeriesWaterfall'

import item from './D1ChartSeriesWaterfall.vue'

import type { ChartSeriesWaterfallProps } from './props'
export type { ChartSeriesWaterfallProps } from './props'

export const D1ChartSeriesWaterfall: DefineSetupFnComponent<
  ChartSeriesWaterfallProps,
  ShortEmitsToObject<ChartSeriesWaterfallEmits>,
  SlotsType<ChartSeriesWaterfallSlots>
> = item
