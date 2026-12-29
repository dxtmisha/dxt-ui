import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CmsAuthorizationEmits, CmsAuthorizationProps, CmsAuthorizationSlots } from './types'

import item from './CmsAuthorization.vue'

export { CmsAuthorizationMode } from './types'
export type * from './types'

export const CmsAuthorization: DefineSetupFnComponent<
  CmsAuthorizationProps,
  ShortEmitsToObject<CmsAuthorizationEmits>,
  SlotsType<CmsAuthorizationSlots>
> = item
