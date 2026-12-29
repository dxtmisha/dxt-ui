import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatQuoteWikiData } from './wikiData'

export const ChatQuoteWikiStorybook = new WikiStorybook(
  ChatQuoteWikiData.component,
  ChatQuoteWikiData.props,
  ChatQuoteWikiData.defaults,
  ChatQuoteWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
