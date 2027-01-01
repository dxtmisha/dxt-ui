import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { SocialItemEmits, SocialItemSlots } from '@dxtmisha/constructor/SocialItem'

import item from './D1SocialItem.vue'

import type { SocialItemProps } from './props'
export type { SocialItemProps } from './props'

export const D1SocialItem: DefineSetupFnComponent<
  SocialItemProps,
  ShortEmitsToObject<SocialItemEmits>,
  SlotsType<SocialItemSlots>
> = item
