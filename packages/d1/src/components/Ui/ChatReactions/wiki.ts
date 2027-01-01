import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatReactionsWikiData } from './wikiData'

export const ChatReactionsWikiStorybook = new WikiStorybook(
  ChatReactionsWikiData.component,
  ChatReactionsWikiData.props,
  ChatReactionsWikiData.defaults,
  ChatReactionsWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
