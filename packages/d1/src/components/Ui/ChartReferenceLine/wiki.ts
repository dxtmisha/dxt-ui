import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ChartReferenceLineWikiData } from './wikiData'

export const ChartReferenceLineWikiStorybook = new WikiStorybook(
  ChartReferenceLineWikiData.component,
  ChartReferenceLineWikiData.props,
  ChartReferenceLineWikiData.defaults,
  ChartReferenceLineWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
