import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ArticleCardWikiData } from './wikiData'

export const ArticleCardWikiStorybook = new WikiStorybook(
  ArticleCardWikiData.component,
  ArticleCardWikiData.props,
  ArticleCardWikiData.defaults,
  ArticleCardWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
