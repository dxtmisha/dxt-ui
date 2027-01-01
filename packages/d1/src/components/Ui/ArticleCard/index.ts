import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ArticleCardEmits, ArticleCardSlots } from '@dxtmisha/constructor/ArticleCard'

import item from './D1ArticleCard.vue'

import type { ArticleCardProps } from './props'
export type { ArticleCardProps } from './props'

export const D1ArticleCard: DefineSetupFnComponent<
  ArticleCardProps,
  ShortEmitsToObject<ArticleCardEmits>,
  SlotsType<ArticleCardSlots>
> = item
