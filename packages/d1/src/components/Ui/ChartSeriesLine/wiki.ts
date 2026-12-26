import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesLineWikiData } from './wikiData'

export const ChartSeriesLineWikiStorybook = new WikiStorybook(
  ChartSeriesLineWikiData.component,
  ChartSeriesLineWikiData.props,
  ChartSeriesLineWikiData.defaults,
  ChartSeriesLineWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
