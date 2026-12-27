import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { InputTimeWikiData } from './wikiData'

export const InputTimeWikiStorybook = new WikiStorybook(
  InputTimeWikiData.component,
  InputTimeWikiData.props,
  InputTimeWikiData.defaults,
  InputTimeWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
