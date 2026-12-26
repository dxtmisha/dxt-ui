import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartBarSimpleEmits, ChartBarSimpleSlots } from '@dxtmisha/constructor/ChartBarSimple'

import item from './D1ChartBarSimple.vue'

import type { ChartBarSimpleProps } from './props'
export type { ChartBarSimpleProps } from './props'

export const D1ChartBarSimple: DefineSetupFnComponent<
  ChartBarSimpleProps,
  ShortEmitsToObject<ChartBarSimpleEmits>,
  SlotsType<ChartBarSimpleSlots>
> = item
