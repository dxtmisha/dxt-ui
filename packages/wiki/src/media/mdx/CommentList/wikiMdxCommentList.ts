import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import commentListEn from './commentList.en.mdx'
import commentListRu from './commentList.ru.mdx'
import commentListMaxDepthEn from './maxDepth.en.mdx'
import commentListMaxDepthRu from './maxDepth.ru.mdx'
import commentListEventLikeEn from './event.like.en.mdx'
import commentListEventLikeRu from './event.like.ru.mdx'
import commentListEventReplyEn from './event.reply.en.mdx'
import commentListEventReplyRu from './event.reply.ru.mdx'
import commentListEventEditEn from './event.edit.en.mdx'
import commentListEventEditRu from './event.edit.ru.mdx'
import commentListEventRemoveEn from './event.remove.en.mdx'
import commentListEventRemoveRu from './event.remove.ru.mdx'
import commentListSlotsEn from './slots.en.mdx'
import commentListSlotsRu from './slots.ru.mdx'

/**
 * MDX files for CommentList component
 *
 * MDX файлы для компонента CommentList
 */
export const wikiMdxCommentList: StorybookComponentsMdxItem = {
  name: 'CommentList',
  descriptions: {
    'commentList': {
      en: commentListEn,
      ru: commentListRu
    },
    'maxDepth': {
      en: commentListMaxDepthEn,
      ru: commentListMaxDepthRu
    },
    'event.like': {
      en: commentListEventLikeEn,
      ru: commentListEventLikeRu
    },
    'event.reply': {
      en: commentListEventReplyEn,
      ru: commentListEventReplyRu
    },
    'event.edit': {
      en: commentListEventEditEn,
      ru: commentListEventEditRu
    },
    'event.remove': {
      en: commentListEventRemoveEn,
      ru: commentListEventRemoveRu
    },
    'slots': {
      en: commentListSlotsEn,
      ru: commentListSlotsRu
    }
  }
}
