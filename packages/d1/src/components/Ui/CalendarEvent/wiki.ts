import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarEventWikiData } from './wikiData'

export const CalendarEventWikiStorybook = new WikiStorybook(
  CalendarEventWikiData.component,
  CalendarEventWikiData.props,
  CalendarEventWikiData.defaults,
  CalendarEventWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
