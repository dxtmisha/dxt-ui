import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartLegendWikiData } from './wikiData'

export const ChartLegendWikiStorybook = new WikiStorybook(
  ChartLegendWikiData.component,
  ChartLegendWikiData.props,
  ChartLegendWikiData.defaults,
  ChartLegendWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
