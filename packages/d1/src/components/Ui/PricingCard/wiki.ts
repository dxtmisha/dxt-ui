import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { PricingCardWikiData } from './wikiData'

export const PricingCardWikiStorybook = new WikiStorybook(
  PricingCardWikiData.component,
  PricingCardWikiData.props,
  PricingCardWikiData.defaults,
  PricingCardWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
