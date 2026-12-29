import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesWaterfallWikiData } from './wikiData'

export const ChartSeriesWaterfallWikiStorybook = new WikiStorybook(
  ChartSeriesWaterfallWikiData.component,
  ChartSeriesWaterfallWikiData.props,
  ChartSeriesWaterfallWikiData.defaults,
  ChartSeriesWaterfallWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
