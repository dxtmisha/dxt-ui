import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { CommentEmits, CommentSlots } from '@dxtmisha/constructor/Comment'

import item from './D1Comment.vue'

import type { CommentProps } from './props'
export type { CommentProps } from './props'

export const D1Comment: DefineSetupFnComponent<
  CommentProps,
  ShortEmitsToObject<CommentEmits>,
  SlotsType<CommentSlots>
> = item
