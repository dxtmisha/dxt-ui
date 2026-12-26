import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartTooltipEmits, ChartTooltipSlots } from '@dxtmisha/constructor/ChartTooltip'

import item from './D1ChartTooltip.vue'

import type { ChartTooltipProps } from './props'
export type { ChartTooltipProps } from './props'

export const D1ChartTooltip: DefineSetupFnComponent<
  ChartTooltipProps,
  ShortEmitsToObject<ChartTooltipEmits>,
  SlotsType<ChartTooltipSlots>
> = item
