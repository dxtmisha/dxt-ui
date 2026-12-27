import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarItemWikiData } from './wikiData'

export const CalendarItemWikiStorybook = new WikiStorybook(
  CalendarItemWikiData.component,
  CalendarItemWikiData.props,
  CalendarItemWikiData.defaults,
  CalendarItemWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
