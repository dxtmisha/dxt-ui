import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { GalleryWikiData } from './wikiData'

export const GalleryWikiStorybook = new WikiStorybook(
  GalleryWikiData.component,
  GalleryWikiData.props,
  GalleryWikiData.defaults,
  GalleryWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
