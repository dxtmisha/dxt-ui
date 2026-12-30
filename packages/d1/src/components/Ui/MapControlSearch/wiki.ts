import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapControlSearchWikiData } from './wikiData'

export const MapControlSearchWikiStorybook = new WikiStorybook(
  MapControlSearchWikiData.component,
  MapControlSearchWikiData.props,
  MapControlSearchWikiData.defaults,
  MapControlSearchWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
