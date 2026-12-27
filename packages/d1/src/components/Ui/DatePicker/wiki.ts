import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { DatePickerWikiData } from './wikiData'

export const DatePickerWikiStorybook = new WikiStorybook(
  DatePickerWikiData.component,
  DatePickerWikiData.props,
  DatePickerWikiData.defaults,
  DatePickerWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
