import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { SidebarEmits, SidebarSlots } from '@dxtmisha/constructor/Sidebar'

import item from './D1Sidebar.vue'

import type { SidebarProps } from './props'
export type { SidebarProps } from './props'

export const D1Sidebar: DefineSetupFnComponent<
  SidebarProps,
  ShortEmitsToObject<SidebarEmits>,
  SlotsType<SidebarSlots>
> = item
