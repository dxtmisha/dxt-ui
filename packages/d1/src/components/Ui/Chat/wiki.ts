import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatWikiData } from './wikiData'

export const ChatWikiStorybook = new WikiStorybook(
  ChatWikiData.component,
  ChatWikiData.props,
  ChatWikiData.defaults,
  ChatWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
