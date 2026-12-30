import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapControlsWikiData } from './wikiData'

export const MapControlsWikiStorybook = new WikiStorybook(
  MapControlsWikiData.component,
  MapControlsWikiData.props,
  MapControlsWikiData.defaults,
  MapControlsWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
