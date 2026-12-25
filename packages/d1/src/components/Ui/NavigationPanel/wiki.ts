import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { NavigationPanelWikiData } from './wikiData'

export const NavigationPanelWikiStorybook = new WikiStorybook(
  NavigationPanelWikiData.component,
  NavigationPanelWikiData.props,
  NavigationPanelWikiData.defaults,
  NavigationPanelWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
