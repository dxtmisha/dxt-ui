import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CommentWikiData } from './wikiData'

export const CommentWikiStorybook = new WikiStorybook(
  CommentWikiData.component,
  CommentWikiData.props,
  CommentWikiData.defaults,
  CommentWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
