import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesLineEmits, ChartSeriesLineSlots } from '@dxtmisha/constructor/ChartSeriesLine'

import item from './D1ChartSeriesLine.vue'

import type { ChartSeriesLineProps } from './props'
export type { ChartSeriesLineProps } from './props'

export const D1ChartSeriesLine: DefineSetupFnComponent<
  ChartSeriesLineProps,
  ShortEmitsToObject<ChartSeriesLineEmits>,
  SlotsType<ChartSeriesLineSlots>
> = item
