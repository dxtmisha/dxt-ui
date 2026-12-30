import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapControlZoomWikiData } from './wikiData'

export const MapControlZoomWikiStorybook = new WikiStorybook(
  MapControlZoomWikiData.component,
  MapControlZoomWikiData.props,
  MapControlZoomWikiData.defaults,
  MapControlZoomWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
