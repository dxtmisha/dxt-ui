import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ArticleContentEmits, ArticleContentSlots } from '@dxtmisha/constructor/ArticleContent'

import item from './D1ArticleContent.vue'

import type { ArticleContentProps } from './props'
export type { ArticleContentProps } from './props'

export const D1ArticleContent: DefineSetupFnComponent<
  ArticleContentProps,
  ShortEmitsToObject<ArticleContentEmits>,
  SlotsType<ArticleContentSlots>
> = item
