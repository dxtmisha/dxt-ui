import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { WidgetGridEmits, WidgetGridSlots } from '@dxtmisha/constructor/WidgetGrid'

import item from './D1WidgetGrid.vue'

import type { WidgetGridProps } from './props'
export type { WidgetGridProps } from './props'

export const D1WidgetGrid: DefineSetupFnComponent<
  WidgetGridProps,
  ShortEmitsToObject<WidgetGridEmits>,
  SlotsType<WidgetGridSlots>
> = item
