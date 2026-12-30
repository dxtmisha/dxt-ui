import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CmsAppEmits, CmsAppProps, CmsAppSlots } from './types'

import item from './CmsApp.vue'

export type * from './types'

export const CmsApp: DefineSetupFnComponent<
  CmsAppProps,
  ShortEmitsToObject<CmsAppEmits>,
  SlotsType<CmsAppSlots>
> = item
