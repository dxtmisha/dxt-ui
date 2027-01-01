import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import commentEn from './comment.en.mdx'
import commentRu from './comment.ru.mdx'
import commentRatingEn from './rating.en.mdx'
import commentRatingRu from './rating.ru.mdx'
import commentActionsEn from './actions.en.mdx'
import commentActionsRu from './actions.ru.mdx'
import commentEventLikeEn from './event.like.en.mdx'
import commentEventLikeRu from './event.like.ru.mdx'
import commentEventReplyEn from './event.reply.en.mdx'
import commentEventReplyRu from './event.reply.ru.mdx'
import commentEventEditEn from './event.edit.en.mdx'
import commentEventEditRu from './event.edit.ru.mdx'
import commentEventRemoveEn from './event.remove.en.mdx'
import commentEventRemoveRu from './event.remove.ru.mdx'
import commentSlotsEn from './slots.en.mdx'
import commentSlotsRu from './slots.ru.mdx'

/**
 * MDX files for Comment component
 *
 * MDX файлы для компонента Comment
 */
export const wikiMdxComment: StorybookComponentsMdxItem = {
  name: 'Comment',
  descriptions: {
    'comment': {
      en: commentEn,
      ru: commentRu
    },
    'rating': {
      en: commentRatingEn,
      ru: commentRatingRu
    },
    'actions': {
      en: commentActionsEn,
      ru: commentActionsRu
    },
    'event.like': {
      en: commentEventLikeEn,
      ru: commentEventLikeRu
    },
    'event.reply': {
      en: commentEventReplyEn,
      ru: commentEventReplyRu
    },
    'event.edit': {
      en: commentEventEditEn,
      ru: commentEventEditRu
    },
    'event.remove': {
      en: commentEventRemoveEn,
      ru: commentEventRemoveRu
    },
    'slots': {
      en: commentSlotsEn,
      ru: commentSlotsRu
    }
  }
}
