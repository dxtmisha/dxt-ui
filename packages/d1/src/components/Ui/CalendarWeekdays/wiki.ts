import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarWeekdaysWikiData } from './wikiData'

export const CalendarWeekdaysWikiStorybook = new WikiStorybook(
  CalendarWeekdaysWikiData.component,
  CalendarWeekdaysWikiData.props,
  CalendarWeekdaysWikiData.defaults,
  CalendarWeekdaysWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
