import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ImageZoomWikiData } from './wikiData'

export const ImageZoomWikiStorybook = new WikiStorybook(
  ImageZoomWikiData.component,
  ImageZoomWikiData.props,
  ImageZoomWikiData.defaults,
  ImageZoomWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
