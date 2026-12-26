import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { PanelWikiData } from './wikiData'

export const PanelWikiStorybook = new WikiStorybook(
  PanelWikiData.component,
  PanelWikiData.props,
  PanelWikiData.defaults,
  PanelWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
