import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { TableOfContentsWikiData } from './wikiData'

export const TableOfContentsWikiStorybook = new WikiStorybook(
  TableOfContentsWikiData.component,
  TableOfContentsWikiData.props,
  TableOfContentsWikiData.defaults,
  TableOfContentsWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
