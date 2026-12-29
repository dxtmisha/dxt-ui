import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { SwatchWikiData } from './wikiData'

export const SwatchWikiStorybook = new WikiStorybook(
  SwatchWikiData.component,
  SwatchWikiData.props,
  SwatchWikiData.defaults,
  SwatchWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
