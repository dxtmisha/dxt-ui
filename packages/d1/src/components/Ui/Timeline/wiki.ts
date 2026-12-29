import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { TimelineWikiData } from './wikiData'

export const TimelineWikiStorybook = new WikiStorybook(
  TimelineWikiData.component,
  TimelineWikiData.props,
  TimelineWikiData.defaults,
  TimelineWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
