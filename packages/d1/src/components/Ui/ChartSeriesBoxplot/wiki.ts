import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesBoxplotWikiData } from './wikiData'

export const ChartSeriesBoxplotWikiStorybook = new WikiStorybook(
  ChartSeriesBoxplotWikiData.component,
  ChartSeriesBoxplotWikiData.props,
  ChartSeriesBoxplotWikiData.defaults,
  ChartSeriesBoxplotWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
