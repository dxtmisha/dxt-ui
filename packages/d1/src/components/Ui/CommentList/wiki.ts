import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CommentListWikiData } from './wikiData'

export const CommentListWikiStorybook = new WikiStorybook(
  CommentListWikiData.component,
  CommentListWikiData.props,
  CommentListWikiData.defaults,
  CommentListWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
