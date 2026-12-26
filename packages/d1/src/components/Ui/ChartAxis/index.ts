import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartAxisEmits, ChartAxisSlots } from '@dxtmisha/constructor/ChartAxis'

import item from './D1ChartAxis.vue'

import type { ChartAxisProps } from './props'
export type { ChartAxisProps } from './props'

export const D1ChartAxis: DefineSetupFnComponent<
  ChartAxisProps,
  ShortEmitsToObject<ChartAxisEmits>,
  SlotsType<ChartAxisSlots>
> = item
