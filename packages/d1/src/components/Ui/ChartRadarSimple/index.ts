import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartRadarSimpleEmits, ChartRadarSimpleSlots } from '@dxtmisha/constructor/ChartRadarSimple'

import item from './D1ChartRadarSimple.vue'

import type { ChartRadarSimpleProps } from './props'
export type { ChartRadarSimpleProps } from './props'

export const D1ChartRadarSimple: DefineSetupFnComponent<
  ChartRadarSimpleProps,
  ShortEmitsToObject<ChartRadarSimpleEmits>,
  SlotsType<ChartRadarSimpleSlots>
> = item
