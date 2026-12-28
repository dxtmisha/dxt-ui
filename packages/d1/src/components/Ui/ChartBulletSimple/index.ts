import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChartBulletSimpleEmits, ChartBulletSimpleSlots } from '@dxtmisha/constructor/ChartBulletSimple'

import item from './D1ChartBulletSimple.vue'

import type { ChartBulletSimpleProps } from './props'
export type { ChartBulletSimpleProps } from './props'

export const D1ChartBulletSimple: DefineSetupFnComponent<
  ChartBulletSimpleProps,
  ShortEmitsToObject<ChartBulletSimpleEmits>,
  SlotsType<ChartBulletSimpleSlots>
> = item
