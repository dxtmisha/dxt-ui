import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartEmits, ChartSlots } from '@dxtmisha/constructor/Chart'

import item from './D1Chart.vue'

import type { ChartProps } from './props'
export type { ChartProps } from './props'

export const D1Chart: DefineSetupFnComponent<
  ChartProps,
  ShortEmitsToObject<ChartEmits>,
  SlotsType<ChartSlots>
> = item
