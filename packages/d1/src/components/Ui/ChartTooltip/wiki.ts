import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartTooltipWikiData } from './wikiData'

export const ChartTooltipWikiStorybook = new WikiStorybook(
  ChartTooltipWikiData.component,
  ChartTooltipWikiData.props,
  ChartTooltipWikiData.defaults,
  ChartTooltipWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
