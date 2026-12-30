import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { InputAddressWikiData } from './wikiData'

export const InputAddressWikiStorybook = new WikiStorybook(
  InputAddressWikiData.component,
  InputAddressWikiData.props,
  InputAddressWikiData.defaults,
  InputAddressWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
