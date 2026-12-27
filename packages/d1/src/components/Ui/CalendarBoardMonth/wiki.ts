import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarBoardMonthWikiData } from './wikiData'

export const CalendarBoardMonthWikiStorybook = new WikiStorybook(
  CalendarBoardMonthWikiData.component,
  CalendarBoardMonthWikiData.props,
  CalendarBoardMonthWikiData.defaults,
  CalendarBoardMonthWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
