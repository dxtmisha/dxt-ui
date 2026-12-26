import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CarouselMultipleWikiData } from './wikiData'

export const CarouselMultipleWikiStorybook = new WikiStorybook(
  CarouselMultipleWikiData.component,
  CarouselMultipleWikiData.props,
  CarouselMultipleWikiData.defaults,
  CarouselMultipleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
