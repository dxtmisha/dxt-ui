import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CarouselWikiData } from './wikiData'

export const CarouselWikiStorybook = new WikiStorybook(
  CarouselWikiData.component,
  CarouselWikiData.props,
  CarouselWikiData.defaults,
  CarouselWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
