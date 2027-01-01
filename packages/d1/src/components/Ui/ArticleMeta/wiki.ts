import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ArticleMetaWikiData } from './wikiData'

export const ArticleMetaWikiStorybook = new WikiStorybook(
  ArticleMetaWikiData.component,
  ArticleMetaWikiData.props,
  ArticleMetaWikiData.defaults,
  ArticleMetaWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
