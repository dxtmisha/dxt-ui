import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesLollipopWikiData } from './wikiData'

export const ChartSeriesLollipopWikiStorybook = new WikiStorybook(
  ChartSeriesLollipopWikiData.component,
  ChartSeriesLollipopWikiData.props,
  ChartSeriesLollipopWikiData.defaults,
  ChartSeriesLollipopWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
