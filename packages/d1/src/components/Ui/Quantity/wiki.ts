import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { QuantityWikiData } from './wikiData'

export const QuantityWikiStorybook = new WikiStorybook(
  QuantityWikiData.component,
  QuantityWikiData.props,
  QuantityWikiData.defaults,
  QuantityWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
