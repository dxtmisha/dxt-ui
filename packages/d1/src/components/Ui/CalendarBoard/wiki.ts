import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarBoardWikiData } from './wikiData'

export const CalendarBoardWikiStorybook = new WikiStorybook(
  CalendarBoardWikiData.component,
  CalendarBoardWikiData.props,
  CalendarBoardWikiData.defaults,
  CalendarBoardWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
