import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { GalleryThumbnailsWikiData } from './wikiData'

export const GalleryThumbnailsWikiStorybook = new WikiStorybook(
  GalleryThumbnailsWikiData.component,
  GalleryThumbnailsWikiData.props,
  GalleryThumbnailsWikiData.defaults,
  GalleryThumbnailsWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
