import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartTreemapSimpleWikiData } from './wikiData'

export const ChartTreemapSimpleWikiStorybook = new WikiStorybook(
  ChartTreemapSimpleWikiData.component,
  ChartTreemapSimpleWikiData.props,
  ChartTreemapSimpleWikiData.defaults,
  ChartTreemapSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
