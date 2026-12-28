import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarBoardWeekWikiData } from './wikiData'

export const CalendarBoardWeekWikiStorybook = new WikiStorybook(
  CalendarBoardWeekWikiData.component,
  CalendarBoardWeekWikiData.props,
  CalendarBoardWeekWikiData.defaults,
  CalendarBoardWeekWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
