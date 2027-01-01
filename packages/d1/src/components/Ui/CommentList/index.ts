import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CommentListEmits, CommentListSlots } from '@dxtmisha/constructor/CommentList'

import item from './D1CommentList.vue'

import type { CommentListProps } from './props'
export type { CommentListProps } from './props'

export const D1CommentList: DefineSetupFnComponent<
  CommentListProps,
  ShortEmitsToObject<CommentListEmits>,
  SlotsType<CommentListSlots>
> = item
