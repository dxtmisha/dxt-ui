import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ArticleContentWikiData } from './wikiData'

export const ArticleContentWikiStorybook = new WikiStorybook(
  ArticleContentWikiData.component,
  ArticleContentWikiData.props,
  ArticleContentWikiData.defaults,
  ArticleContentWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
