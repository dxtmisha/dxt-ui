import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartRadarSimpleWikiData } from './wikiData'

export const ChartRadarSimpleWikiStorybook = new WikiStorybook(
  ChartRadarSimpleWikiData.component,
  ChartRadarSimpleWikiData.props,
  ChartRadarSimpleWikiData.defaults,
  ChartRadarSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
