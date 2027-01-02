// export:none

import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CmsAuthorizationBackgroundImageEmits, CmsAuthorizationBackgroundImageProps, CmsAuthorizationBackgroundImageSlots } from './types'

import item from './CmsAuthorizationBackgroundImage.vue'

export type * from './types'

export const CmsAuthorizationBackgroundImage: DefineSetupFnComponent<
  CmsAuthorizationBackgroundImageProps,
  ShortEmitsToObject<CmsAuthorizationBackgroundImageEmits>,
  SlotsType<CmsAuthorizationBackgroundImageSlots>
> = item
