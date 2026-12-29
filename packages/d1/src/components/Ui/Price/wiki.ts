import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { PriceWikiData } from './wikiData'

export const PriceWikiStorybook = new WikiStorybook(
  PriceWikiData.component,
  PriceWikiData.props,
  PriceWikiData.defaults,
  PriceWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
