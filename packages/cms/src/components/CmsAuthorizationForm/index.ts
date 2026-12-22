import type { DefineSetupFnComponent, ShortEmitsToObject } from 'vue'
import type { CmsAuthorizationFormEmits, CmsAuthorizationFormProps } from './types'

import item from './CmsAuthorizationForm.vue'

export type * from './types'

export const CmsAuthorizationForm: DefineSetupFnComponent<
  CmsAuthorizationFormProps,
  ShortEmitsToObject<CmsAuthorizationFormEmits>
> = item
