import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CalendarSelectWikiData } from './wikiData'

export const CalendarSelectWikiStorybook = new WikiStorybook(
  CalendarSelectWikiData.component,
  CalendarSelectWikiData.props,
  CalendarSelectWikiData.defaults,
  CalendarSelectWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
