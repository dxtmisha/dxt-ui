import type { DefineSetupFnComponent, ShortEmitsToObject } from 'vue'

import item from './CmsAuthorizationForm.vue'

import type { CmsAuthorizationFormEmits, CmsAuthorizationFormProps } from './types'

export type * from './types'

export const CmsAuthorizationForm: DefineSetupFnComponent<
  CmsAuthorizationFormProps,
  ShortEmitsToObject<CmsAuthorizationFormEmits>
> = item
