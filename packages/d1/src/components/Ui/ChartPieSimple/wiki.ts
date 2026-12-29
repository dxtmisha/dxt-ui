import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartPieSimpleWikiData } from './wikiData'

export const ChartPieSimpleWikiStorybook = new WikiStorybook(
  ChartPieSimpleWikiData.component,
  ChartPieSimpleWikiData.props,
  ChartPieSimpleWikiData.defaults,
  ChartPieSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
