import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { InputPlaceWikiData } from './wikiData'

export const InputPlaceWikiStorybook = new WikiStorybook(
  InputPlaceWikiData.component,
  InputPlaceWikiData.props,
  InputPlaceWikiData.defaults,
  InputPlaceWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
