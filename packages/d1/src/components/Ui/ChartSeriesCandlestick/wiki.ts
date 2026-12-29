import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartSeriesCandlestickWikiData } from './wikiData'

export const ChartSeriesCandlestickWikiStorybook = new WikiStorybook(
  ChartSeriesCandlestickWikiData.component,
  ChartSeriesCandlestickWikiData.props,
  ChartSeriesCandlestickWikiData.defaults,
  ChartSeriesCandlestickWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
