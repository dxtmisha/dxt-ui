import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarWikiData } from './wikiData'

export const CalendarWikiStorybook = new WikiStorybook(
  CalendarWikiData.component,
  CalendarWikiData.props,
  CalendarWikiData.defaults,
  CalendarWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
