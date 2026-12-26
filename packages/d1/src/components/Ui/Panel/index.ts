import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { PanelEmits, PanelSlots } from '@dxtmisha/constructor/Panel'

import item from './D1Panel.vue'

import type { PanelProps } from './props'
export type { PanelProps } from './props'

export const D1Panel: DefineSetupFnComponent<
  PanelProps,
  ShortEmitsToObject<PanelEmits>,
  SlotsType<PanelSlots>
> = item
