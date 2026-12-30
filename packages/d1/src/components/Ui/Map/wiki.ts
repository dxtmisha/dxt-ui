import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MapWikiData } from './wikiData'

export const MapWikiStorybook = new WikiStorybook(
  MapWikiData.component,
  MapWikiData.props,
  MapWikiData.defaults,
  MapWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
