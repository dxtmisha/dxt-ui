import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatChoicesWikiData } from './wikiData'

export const ChatChoicesWikiStorybook = new WikiStorybook(
  ChatChoicesWikiData.component,
  ChatChoicesWikiData.props,
  ChatChoicesWikiData.defaults,
  ChatChoicesWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
