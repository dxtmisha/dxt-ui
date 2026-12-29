import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { WidgetWikiData } from './wikiData'

export const WidgetWikiStorybook = new WikiStorybook(
  WidgetWikiData.component,
  WidgetWikiData.props,
  WidgetWikiData.defaults,
  WidgetWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
