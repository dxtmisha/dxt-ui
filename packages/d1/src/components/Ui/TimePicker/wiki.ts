import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { TimePickerWikiData } from './wikiData'

export const TimePickerWikiStorybook = new WikiStorybook(
  TimePickerWikiData.component,
  TimePickerWikiData.props,
  TimePickerWikiData.defaults,
  TimePickerWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
