import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartStackedSimpleEmits, ChartStackedSimpleSlots } from '@dxtmisha/constructor/ChartStackedSimple'

import item from './D1ChartStackedSimple.vue'

import type { ChartStackedSimpleProps } from './props'
export type { ChartStackedSimpleProps } from './props'

export const D1ChartStackedSimple: DefineSetupFnComponent<
  ChartStackedSimpleProps,
  ShortEmitsToObject<ChartStackedSimpleEmits>,
  SlotsType<ChartStackedSimpleSlots>
> = item
