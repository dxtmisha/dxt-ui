import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartGridWikiData } from './wikiData'

export const ChartGridWikiStorybook = new WikiStorybook(
  ChartGridWikiData.component,
  ChartGridWikiData.props,
  ChartGridWikiData.defaults,
  ChartGridWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
