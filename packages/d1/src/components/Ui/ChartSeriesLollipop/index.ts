import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartSeriesLollipopEmits, ChartSeriesLollipopSlots } from '@dxtmisha/constructor/ChartSeriesLollipop'

import item from './D1ChartSeriesLollipop.vue'

import type { ChartSeriesLollipopProps } from './props'
export type { ChartSeriesLollipopProps } from './props'

export const D1ChartSeriesLollipop: DefineSetupFnComponent<
  ChartSeriesLollipopProps,
  ShortEmitsToObject<ChartSeriesLollipopEmits>,
  SlotsType<ChartSeriesLollipopSlots>
> = item
