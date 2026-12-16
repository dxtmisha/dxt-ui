import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CmsAuthorizationFormEmits, CmsAuthorizationFormProps, CmsAuthorizationFormSlots } from './types'

import item from './CmsAuthorizationForm.vue'

export type * from './types'

export const CmsAuthorizationForm: DefineSetupFnComponent<
  CmsAuthorizationFormProps,
  ShortEmitsToObject<CmsAuthorizationFormEmits>,
  SlotsType<CmsAuthorizationFormSlots>
> = item
