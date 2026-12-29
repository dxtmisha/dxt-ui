import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { ResultWikiData } from './wikiData'

export const ResultWikiStorybook = new WikiStorybook(
  ResultWikiData.component,
  ResultWikiData.props,
  ResultWikiData.defaults,
  ResultWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
