import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChatComposerWikiData } from './wikiData'

export const ChatComposerWikiStorybook = new WikiStorybook(
  ChatComposerWikiData.component,
  ChatComposerWikiData.props,
  ChatComposerWikiData.defaults,
  ChatComposerWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
