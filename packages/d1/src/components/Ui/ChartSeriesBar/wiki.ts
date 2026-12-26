import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesBarWikiData } from './wikiData'

export const ChartSeriesBarWikiStorybook = new WikiStorybook(
  ChartSeriesBarWikiData.component,
  ChartSeriesBarWikiData.props,
  ChartSeriesBarWikiData.defaults,
  ChartSeriesBarWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
