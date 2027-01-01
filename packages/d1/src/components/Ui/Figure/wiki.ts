import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FigureWikiData } from './wikiData'

export const FigureWikiStorybook = new WikiStorybook(
  FigureWikiData.component,
  FigureWikiData.props,
  FigureWikiData.defaults,
  FigureWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
