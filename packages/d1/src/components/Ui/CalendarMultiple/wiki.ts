import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarMultipleWikiData } from './wikiData'

export const CalendarMultipleWikiStorybook = new WikiStorybook(
  CalendarMultipleWikiData.component,
  CalendarMultipleWikiData.props,
  CalendarMultipleWikiData.defaults,
  CalendarMultipleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
