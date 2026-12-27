import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarBoardTimelineWikiData } from './wikiData'

export const CalendarBoardTimelineWikiStorybook = new WikiStorybook(
  CalendarBoardTimelineWikiData.component,
  CalendarBoardTimelineWikiData.props,
  CalendarBoardTimelineWikiData.defaults,
  CalendarBoardTimelineWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
