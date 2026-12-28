import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartFunnelSimpleWikiData } from './wikiData'

export const ChartFunnelSimpleWikiStorybook = new WikiStorybook(
  ChartFunnelSimpleWikiData.component,
  ChartFunnelSimpleWikiData.props,
  ChartFunnelSimpleWikiData.defaults,
  ChartFunnelSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
