import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ShareEmits, ShareSlots } from '@dxtmisha/constructor/Share'

import item from './D1Share.vue'

import type { ShareProps } from './props'
export type { ShareProps } from './props'

export const D1Share: DefineSetupFnComponent<
  ShareProps,
  ShortEmitsToObject<ShareEmits>,
  SlotsType<ShareSlots>
> = item
