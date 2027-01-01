import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { PageMainWikiData } from './wikiData'

export const PageMainWikiStorybook = new WikiStorybook(
  PageMainWikiData.component,
  PageMainWikiData.props,
  PageMainWikiData.defaults,
  PageMainWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
