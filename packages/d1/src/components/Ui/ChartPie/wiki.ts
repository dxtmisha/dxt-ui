import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartPieWikiData } from './wikiData'

export const ChartPieWikiStorybook = new WikiStorybook(
  ChartPieWikiData.component,
  ChartPieWikiData.props,
  ChartPieWikiData.defaults,
  ChartPieWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
