import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartGaugeSimpleEmits, ChartGaugeSimpleSlots } from '@dxtmisha/constructor/ChartGaugeSimple'

import item from './D1ChartGaugeSimple.vue'

import type { ChartGaugeSimpleProps } from './props'
export type { ChartGaugeSimpleProps } from './props'

export const D1ChartGaugeSimple: DefineSetupFnComponent<
  ChartGaugeSimpleProps,
  ShortEmitsToObject<ChartGaugeSimpleEmits>,
  SlotsType<ChartGaugeSimpleSlots>
> = item
