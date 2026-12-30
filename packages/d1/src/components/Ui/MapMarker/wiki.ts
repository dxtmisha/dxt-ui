import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapMarkerWikiData } from './wikiData'

export const MapMarkerWikiStorybook = new WikiStorybook(
  MapMarkerWikiData.component,
  MapMarkerWikiData.props,
  MapMarkerWikiData.defaults,
  MapMarkerWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
