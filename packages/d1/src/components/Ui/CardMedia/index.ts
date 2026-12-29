import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CardMediaEmits, CardMediaSlots } from '@dxtmisha/constructor/CardMedia'

import item from './D1CardMedia.vue'

import type { CardMediaProps } from './props'
export type { CardMediaProps } from './props'

export const D1CardMedia: DefineSetupFnComponent<
  CardMediaProps,
  ShortEmitsToObject<CardMediaEmits>,
  SlotsType<CardMediaSlots>
> = item
