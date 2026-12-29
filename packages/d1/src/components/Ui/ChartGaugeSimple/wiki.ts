import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartGaugeSimpleWikiData } from './wikiData'

export const ChartGaugeSimpleWikiStorybook = new WikiStorybook(
  ChartGaugeSimpleWikiData.component,
  ChartGaugeSimpleWikiData.props,
  ChartGaugeSimpleWikiData.defaults,
  ChartGaugeSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
