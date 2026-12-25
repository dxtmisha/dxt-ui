import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'

import item from './CmsPasswordResetForm.vue'

import type {
  CmsPasswordResetFormEmits,
  CmsPasswordResetFormProps,
  CmsPasswordResetFormSlots
} from './types'

export type * from './types'

export const CmsPasswordResetForm: DefineSetupFnComponent<
  CmsPasswordResetFormProps,
  ShortEmitsToObject<CmsPasswordResetFormEmits>,
  SlotsType<CmsPasswordResetFormSlots>
> = item
