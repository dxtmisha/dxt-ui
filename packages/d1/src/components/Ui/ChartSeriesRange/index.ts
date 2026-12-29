import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesRangeEmits, ChartSeriesRangeSlots } from '@dxtmisha/constructor/ChartSeriesRange'

import item from './D1ChartSeriesRange.vue'

import type { ChartSeriesRangeProps } from './props'
export type { ChartSeriesRangeProps } from './props'

export const D1ChartSeriesRange: DefineSetupFnComponent<
  ChartSeriesRangeProps,
  ShortEmitsToObject<ChartSeriesRangeEmits>,
  SlotsType<ChartSeriesRangeSlots>
> = item
