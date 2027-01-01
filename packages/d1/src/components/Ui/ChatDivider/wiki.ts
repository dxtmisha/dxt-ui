import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatDividerWikiData } from './wikiData'

export const ChatDividerWikiStorybook = new WikiStorybook(
  ChatDividerWikiData.component,
  ChatDividerWikiData.props,
  ChatDividerWikiData.defaults,
  ChatDividerWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
