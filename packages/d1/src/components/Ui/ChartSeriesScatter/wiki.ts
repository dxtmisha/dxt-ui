import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesScatterWikiData } from './wikiData'

export const ChartSeriesScatterWikiStorybook = new WikiStorybook(
  ChartSeriesScatterWikiData.component,
  ChartSeriesScatterWikiData.props,
  ChartSeriesScatterWikiData.defaults,
  ChartSeriesScatterWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
