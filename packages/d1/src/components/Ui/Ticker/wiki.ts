import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { TickerWikiData } from './wikiData'

export const TickerWikiStorybook = new WikiStorybook(
  TickerWikiData.component,
  TickerWikiData.props,
  TickerWikiData.defaults,
  TickerWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
