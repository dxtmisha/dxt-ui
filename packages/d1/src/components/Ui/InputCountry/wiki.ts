import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { InputCountryWikiData } from './wikiData'

export const InputCountryWikiStorybook = new WikiStorybook(
  InputCountryWikiData.component,
  InputCountryWikiData.props,
  InputCountryWikiData.defaults,
  InputCountryWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
