import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { InputDateWikiData } from './wikiData'

export const InputDateWikiStorybook = new WikiStorybook(
  InputDateWikiData.component,
  InputDateWikiData.props,
  InputDateWikiData.defaults,
  InputDateWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
