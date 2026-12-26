import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartAxisWikiData } from './wikiData'

export const ChartAxisWikiStorybook = new WikiStorybook(
  ChartAxisWikiData.component,
  ChartAxisWikiData.props,
  ChartAxisWikiData.defaults,
  ChartAxisWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
