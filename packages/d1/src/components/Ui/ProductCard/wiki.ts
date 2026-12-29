import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ProductCardWikiData } from './wikiData'

export const ProductCardWikiStorybook = new WikiStorybook(
  ProductCardWikiData.component,
  ProductCardWikiData.props,
  ProductCardWikiData.defaults,
  ProductCardWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
