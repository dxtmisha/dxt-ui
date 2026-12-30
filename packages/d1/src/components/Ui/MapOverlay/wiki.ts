import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapOverlayWikiData } from './wikiData'

export const MapOverlayWikiStorybook = new WikiStorybook(
  MapOverlayWikiData.component,
  MapOverlayWikiData.props,
  MapOverlayWikiData.defaults,
  MapOverlayWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
