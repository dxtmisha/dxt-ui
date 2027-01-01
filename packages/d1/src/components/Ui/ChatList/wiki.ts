import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatListWikiData } from './wikiData'

export const ChatListWikiStorybook = new WikiStorybook(
  ChatListWikiData.component,
  ChatListWikiData.props,
  ChatListWikiData.defaults,
  ChatListWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
