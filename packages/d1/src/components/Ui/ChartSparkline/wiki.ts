import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSparklineWikiData } from './wikiData'

export const ChartSparklineWikiStorybook = new WikiStorybook(
  ChartSparklineWikiData.component,
  ChartSparklineWikiData.props,
  ChartSparklineWikiData.defaults,
  ChartSparklineWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
