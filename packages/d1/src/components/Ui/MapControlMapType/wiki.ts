import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapControlMapTypeWikiData } from './wikiData'

export const MapControlMapTypeWikiStorybook = new WikiStorybook(
  MapControlMapTypeWikiData.component,
  MapControlMapTypeWikiData.props,
  MapControlMapTypeWikiData.defaults,
  MapControlMapTypeWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
