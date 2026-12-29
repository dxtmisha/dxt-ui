import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartBulletSimpleWikiData } from './wikiData'

export const ChartBulletSimpleWikiStorybook = new WikiStorybook(
  ChartBulletSimpleWikiData.component,
  ChartBulletSimpleWikiData.props,
  ChartBulletSimpleWikiData.defaults,
  ChartBulletSimpleWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
