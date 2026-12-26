import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartWikiData } from './wikiData'

export const ChartWikiStorybook = new WikiStorybook(
  ChartWikiData.component,
  ChartWikiData.props,
  ChartWikiData.defaults,
  ChartWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
