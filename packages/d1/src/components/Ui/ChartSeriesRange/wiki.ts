import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesRangeWikiData } from './wikiData'

export const ChartSeriesRangeWikiStorybook = new WikiStorybook(
  ChartSeriesRangeWikiData.component,
  ChartSeriesRangeWikiData.props,
  ChartSeriesRangeWikiData.defaults,
  ChartSeriesRangeWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
