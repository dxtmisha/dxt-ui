import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatListItemWikiData } from './wikiData'

export const ChatListItemWikiStorybook = new WikiStorybook(
  ChatListItemWikiData.component,
  ChatListItemWikiData.props,
  ChatListItemWikiData.defaults,
  ChatListItemWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
