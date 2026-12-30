import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'

import item from './ComponentStorageOutlet.vue'

import type {
  ComponentStorageOutletEmits,
  ComponentStorageOutletProps,
  ComponentStorageOutletSlots
} from './types'

export type * from './types'

export const ComponentStorageOutlet: DefineSetupFnComponent<
  ComponentStorageOutletProps,
  ShortEmitsToObject<ComponentStorageOutletEmits>,
  SlotsType<ComponentStorageOutletSlots>
> = item
