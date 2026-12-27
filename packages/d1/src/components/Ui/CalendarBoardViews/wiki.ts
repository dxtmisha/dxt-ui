import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarBoardViewsWikiData } from './wikiData'

export const CalendarBoardViewsWikiStorybook = new WikiStorybook(
  CalendarBoardViewsWikiData.component,
  CalendarBoardViewsWikiData.props,
  CalendarBoardViewsWikiData.defaults,
  CalendarBoardViewsWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
