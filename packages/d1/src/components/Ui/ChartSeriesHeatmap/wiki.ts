import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesHeatmapWikiData } from './wikiData'

export const ChartSeriesHeatmapWikiStorybook = new WikiStorybook(
  ChartSeriesHeatmapWikiData.component,
  ChartSeriesHeatmapWikiData.props,
  ChartSeriesHeatmapWikiData.defaults,
  ChartSeriesHeatmapWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
