import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { PlateWikiData } from './wikiData'

export const PlateWikiStorybook = new WikiStorybook(
  PlateWikiData.component,
  PlateWikiData.props,
  PlateWikiData.defaults,
  PlateWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
