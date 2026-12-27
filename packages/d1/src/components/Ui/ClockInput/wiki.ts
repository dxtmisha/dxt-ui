import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ClockInputWikiData } from './wikiData'

export const ClockInputWikiStorybook = new WikiStorybook(
  ClockInputWikiData.component,
  ClockInputWikiData.props,
  ClockInputWikiData.defaults,
  ClockInputWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
