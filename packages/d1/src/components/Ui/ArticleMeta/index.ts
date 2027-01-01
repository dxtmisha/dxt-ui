import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ArticleMetaEmits, ArticleMetaSlots } from '@dxtmisha/constructor/ArticleMeta'

import item from './D1ArticleMeta.vue'

import type { ArticleMetaProps } from './props'
export type { ArticleMetaProps } from './props'

export const D1ArticleMeta: DefineSetupFnComponent<
  ArticleMetaProps,
  ShortEmitsToObject<ArticleMetaEmits>,
  SlotsType<ArticleMetaSlots>
> = item
