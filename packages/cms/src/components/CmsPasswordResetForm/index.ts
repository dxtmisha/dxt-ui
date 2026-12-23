import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type {
  CmsPasswordResetFormEmits,
  CmsPasswordResetFormProps,
  CmsPasswordResetFormSlots
} from './types'

import item from './CmsPasswordResetForm.vue'

export type * from './types'

export const CmsPasswordResetForm: DefineSetupFnComponent<
  CmsPasswordResetFormProps,
  ShortEmitsToObject<CmsPasswordResetFormEmits>,
  SlotsType<CmsPasswordResetFormSlots>
> = item
