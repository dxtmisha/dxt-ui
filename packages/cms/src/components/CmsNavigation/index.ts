import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CmsNavigationEmits, CmsNavigationProps, CmsNavigationSlots } from './types'

import item from './CmsNavigation.vue'

export type * from './types'

export const CmsNavigation: DefineSetupFnComponent<
  CmsNavigationProps,
  ShortEmitsToObject<CmsNavigationEmits>,
  SlotsType<CmsNavigationSlots>
> = item
