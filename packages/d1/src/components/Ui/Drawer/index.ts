import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { DrawerEmits, DrawerSlots } from '@dxtmisha/constructor/Drawer'

import item from './D1Drawer.vue'

import type { DrawerProps } from './props'
export type { DrawerProps } from './props'

export const D1Drawer: DefineSetupFnComponent<
  DrawerProps,
  ShortEmitsToObject<DrawerEmits>,
  SlotsType<DrawerSlots>
> = item
