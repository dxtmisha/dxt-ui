import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { SocialItemWikiData } from './wikiData'

export const SocialItemWikiStorybook = new WikiStorybook(
  SocialItemWikiData.component,
  SocialItemWikiData.props,
  SocialItemWikiData.defaults,
  SocialItemWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
