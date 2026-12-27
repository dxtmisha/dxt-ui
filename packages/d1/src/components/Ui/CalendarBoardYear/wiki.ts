import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarBoardYearWikiData } from './wikiData'

export const CalendarBoardYearWikiStorybook = new WikiStorybook(
  CalendarBoardYearWikiData.component,
  CalendarBoardYearWikiData.props,
  CalendarBoardYearWikiData.defaults,
  CalendarBoardYearWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
