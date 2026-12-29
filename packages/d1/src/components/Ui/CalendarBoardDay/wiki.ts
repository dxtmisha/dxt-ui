import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarBoardDayWikiData } from './wikiData'

export const CalendarBoardDayWikiStorybook = new WikiStorybook(
  CalendarBoardDayWikiData.component,
  CalendarBoardDayWikiData.props,
  CalendarBoardDayWikiData.defaults,
  CalendarBoardDayWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
