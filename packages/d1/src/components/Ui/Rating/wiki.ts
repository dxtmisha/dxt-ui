import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { RatingWikiData } from './wikiData'

export const RatingWikiStorybook = new WikiStorybook(
  RatingWikiData.component,
  RatingWikiData.props,
  RatingWikiData.defaults,
  RatingWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
