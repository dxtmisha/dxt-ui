import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CarouselPaginationItemWikiData } from './wikiData'

export const CarouselPaginationItemWikiStorybook = new WikiStorybook(
  CarouselPaginationItemWikiData.component,
  CarouselPaginationItemWikiData.props,
  CarouselPaginationItemWikiData.defaults,
  CarouselPaginationItemWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
