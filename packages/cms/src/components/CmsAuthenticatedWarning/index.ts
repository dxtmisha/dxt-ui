import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CmsAuthenticatedWarningEmits, CmsAuthenticatedWarningProps, CmsAuthenticatedWarningSlots } from './types'

import item from './CmsAuthenticatedWarning.vue'

export type * from './types'

export const CmsAuthenticatedWarning: DefineSetupFnComponent<
  CmsAuthenticatedWarningProps,
  ShortEmitsToObject<CmsAuthenticatedWarningEmits>,
  SlotsType<CmsAuthenticatedWarningSlots>
> = item
