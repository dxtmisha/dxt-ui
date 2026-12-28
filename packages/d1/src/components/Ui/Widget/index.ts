import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { WidgetEmits, WidgetSlots } from '@dxtmisha/constructor/Widget'

import item from './D1Widget.vue'

import type { WidgetProps } from './props'
export type { WidgetProps } from './props'

export const D1Widget: DefineSetupFnComponent<
  WidgetProps,
  ShortEmitsToObject<WidgetEmits>,
  SlotsType<WidgetSlots>
> = item
