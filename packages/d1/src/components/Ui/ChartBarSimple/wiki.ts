import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartBarSimpleWikiData } from './wikiData'

export const ChartBarSimpleWikiStorybook = new WikiStorybook(
  ChartBarSimpleWikiData.component,
  ChartBarSimpleWikiData.props,
  ChartBarSimpleWikiData.defaults,
  ChartBarSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
