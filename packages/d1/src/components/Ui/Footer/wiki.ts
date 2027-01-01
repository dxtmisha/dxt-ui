import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FooterWikiData } from './wikiData'

export const FooterWikiStorybook = new WikiStorybook(
  FooterWikiData.component,
  FooterWikiData.props,
  FooterWikiData.defaults,
  FooterWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
