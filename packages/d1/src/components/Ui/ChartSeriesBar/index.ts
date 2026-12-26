import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesBarEmits, ChartSeriesBarSlots } from '@dxtmisha/constructor/ChartSeriesBar'

import item from './D1ChartSeriesBar.vue'

import type { ChartSeriesBarProps } from './props'
export type { ChartSeriesBarProps } from './props'

export const D1ChartSeriesBar: DefineSetupFnComponent<
  ChartSeriesBarProps,
  ShortEmitsToObject<ChartSeriesBarEmits>,
  SlotsType<ChartSeriesBarSlots>
> = item
