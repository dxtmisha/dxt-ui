import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { TagEmits, TagSlots } from '@dxtmisha/constructor/Tag'

import item from './D1Tag.vue'

import type { TagProps } from './props'
export type { TagProps } from './props'

export const D1Tag: DefineSetupFnComponent<
  TagProps,
  ShortEmitsToObject<TagEmits>,
  SlotsType<TagSlots>
> = item
