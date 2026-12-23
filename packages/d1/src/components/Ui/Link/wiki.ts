import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { LinkWikiData } from './wikiData'

export const LinkWikiStorybook = new WikiStorybook(
  LinkWikiData.component,
  LinkWikiData.props,
  LinkWikiData.defaults,
  LinkWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
