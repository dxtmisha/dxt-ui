import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapControlScaleWikiData } from './wikiData'

export const MapControlScaleWikiStorybook = new WikiStorybook(
  MapControlScaleWikiData.component,
  MapControlScaleWikiData.props,
  MapControlScaleWikiData.defaults,
  MapControlScaleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
