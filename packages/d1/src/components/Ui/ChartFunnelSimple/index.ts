import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartFunnelSimpleEmits, ChartFunnelSimpleSlots } from '@dxtmisha/constructor/ChartFunnelSimple'

import item from './D1ChartFunnelSimple.vue'

import type { ChartFunnelSimpleProps } from './props'
export type { ChartFunnelSimpleProps } from './props'

export const D1ChartFunnelSimple: DefineSetupFnComponent<
  ChartFunnelSimpleProps,
  ShortEmitsToObject<ChartFunnelSimpleEmits>,
  SlotsType<ChartFunnelSimpleSlots>
> = item
