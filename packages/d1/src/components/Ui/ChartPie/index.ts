import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartPieEmits, ChartPieSlots } from '@dxtmisha/constructor/ChartPie'

import item from './D1ChartPie.vue'

import type { ChartPieProps } from './props'
export type { ChartPieProps } from './props'

export const D1ChartPie: DefineSetupFnComponent<
  ChartPieProps,
  ShortEmitsToObject<ChartPieEmits>,
  SlotsType<ChartPieSlots>
> = item
