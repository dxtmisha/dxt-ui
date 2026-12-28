import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { WidgetGridWikiData } from './wikiData'

export const WidgetGridWikiStorybook = new WikiStorybook(
  WidgetGridWikiData.component,
  WidgetGridWikiData.props,
  WidgetGridWikiData.defaults,
  WidgetGridWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
