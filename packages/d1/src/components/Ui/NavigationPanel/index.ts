import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { NavigationPanelEmits, NavigationPanelSlots } from '@dxtmisha/constructor/NavigationPanel'

import item from './D1NavigationPanel.vue'

import type { NavigationPanelProps } from './props'
export type { NavigationPanelProps } from './props'

export const D1NavigationPanel: DefineSetupFnComponent<
  NavigationPanelProps,
  ShortEmitsToObject<NavigationPanelEmits>,
  SlotsType<NavigationPanelSlots>
> = item
