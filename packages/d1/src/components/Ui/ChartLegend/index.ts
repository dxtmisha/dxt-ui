import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartLegendEmits, ChartLegendSlots } from '@dxtmisha/constructor/ChartLegend'

import item from './D1ChartLegend.vue'

import type { ChartLegendProps } from './props'
export type { ChartLegendProps } from './props'

export const D1ChartLegend: DefineSetupFnComponent<
  ChartLegendProps,
  ShortEmitsToObject<ChartLegendEmits>,
  SlotsType<ChartLegendSlots>
> = item
