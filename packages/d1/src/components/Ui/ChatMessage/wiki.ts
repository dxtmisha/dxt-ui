import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatMessageWikiData } from './wikiData'

export const ChatMessageWikiStorybook = new WikiStorybook(
  ChatMessageWikiData.component,
  ChatMessageWikiData.props,
  ChatMessageWikiData.defaults,
  ChatMessageWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
