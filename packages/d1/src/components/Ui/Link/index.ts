import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { LinkEmits, LinkSlots } from '@dxtmisha/constructor/Link'

import item from './D1Link.vue'

import type { LinkProps } from './props'
export type { LinkProps } from './props'

export const D1Link: DefineSetupFnComponent<
  LinkProps,
  ShortEmitsToObject<LinkEmits>,
  SlotsType<LinkSlots>
> = item
