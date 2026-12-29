import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { DrawerWikiData } from './wikiData'

export const DrawerWikiStorybook = new WikiStorybook(
  DrawerWikiData.component,
  DrawerWikiData.props,
  DrawerWikiData.defaults,
  DrawerWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
