import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { SidebarWikiData } from './wikiData'

export const SidebarWikiStorybook = new WikiStorybook(
  SidebarWikiData.component,
  SidebarWikiData.props,
  SidebarWikiData.defaults,
  SidebarWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
