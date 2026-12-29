import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { TagWikiData } from './wikiData'

export const TagWikiStorybook = new WikiStorybook(
  TagWikiData.component,
  TagWikiData.props,
  TagWikiData.defaults,
  TagWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
