import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ShareWikiData } from './wikiData'

export const ShareWikiStorybook = new WikiStorybook(
  ShareWikiData.component,
  ShareWikiData.props,
  ShareWikiData.defaults,
  ShareWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
