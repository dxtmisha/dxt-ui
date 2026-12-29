import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartPieSimpleEmits, ChartPieSimpleSlots } from '@dxtmisha/constructor/ChartPieSimple'

import item from './D1ChartPieSimple.vue'

import type { ChartPieSimpleProps } from './props'
export type { ChartPieSimpleProps } from './props'

export const D1ChartPieSimple: DefineSetupFnComponent<
  ChartPieSimpleProps,
  ShortEmitsToObject<ChartPieSimpleEmits>,
  SlotsType<ChartPieSimpleSlots>
> = item
