import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesScatterEmits, ChartSeriesScatterSlots } from '@dxtmisha/constructor/ChartSeriesScatter'

import item from './D1ChartSeriesScatter.vue'

import type { ChartSeriesScatterProps } from './props'
export type { ChartSeriesScatterProps } from './props'

export const D1ChartSeriesScatter: DefineSetupFnComponent<
  ChartSeriesScatterProps,
  ShortEmitsToObject<ChartSeriesScatterEmits>,
  SlotsType<ChartSeriesScatterSlots>
> = item
