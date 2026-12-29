import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartStackedSimpleWikiData } from './wikiData'

export const ChartStackedSimpleWikiStorybook = new WikiStorybook(
  ChartStackedSimpleWikiData.component,
  ChartStackedSimpleWikiData.props,
  ChartStackedSimpleWikiData.defaults,
  ChartStackedSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
