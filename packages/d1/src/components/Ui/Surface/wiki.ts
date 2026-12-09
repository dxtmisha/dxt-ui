import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { SurfaceWikiData } from './wikiData'

export const SurfaceWikiStorybook = new WikiStorybook(
  SurfaceWikiData.component,
  SurfaceWikiData.props,
  SurfaceWikiData.defaults,
  SurfaceWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
