import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapControlGeolocationWikiData } from './wikiData'

export const MapControlGeolocationWikiStorybook = new WikiStorybook(
  MapControlGeolocationWikiData.component,
  MapControlGeolocationWikiData.props,
  MapControlGeolocationWikiData.defaults,
  MapControlGeolocationWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
