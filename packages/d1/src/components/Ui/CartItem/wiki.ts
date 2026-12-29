import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CartItemWikiData } from './wikiData'

export const CartItemWikiStorybook = new WikiStorybook(
  CartItemWikiData.component,
  CartItemWikiData.props,
  CartItemWikiData.defaults,
  CartItemWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
