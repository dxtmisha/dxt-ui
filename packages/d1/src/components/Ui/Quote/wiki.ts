import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { QuoteWikiData } from './wikiData'

export const QuoteWikiStorybook = new WikiStorybook(
  QuoteWikiData.component,
  QuoteWikiData.props,
  QuoteWikiData.defaults,
  QuoteWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
