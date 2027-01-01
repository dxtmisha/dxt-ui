import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { SocialListEmits, SocialListSlots } from '@dxtmisha/constructor/SocialList'

import item from './D1SocialList.vue'

import type { SocialListProps } from './props'
export type { SocialListProps } from './props'

export const D1SocialList: DefineSetupFnComponent<
  SocialListProps,
  ShortEmitsToObject<SocialListEmits>,
  SlotsType<SocialListSlots>
> = item
