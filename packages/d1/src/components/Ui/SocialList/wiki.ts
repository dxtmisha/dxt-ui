import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { SocialListWikiData } from './wikiData'

export const SocialListWikiStorybook = new WikiStorybook(
  SocialListWikiData.component,
  SocialListWikiData.props,
  SocialListWikiData.defaults,
  SocialListWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
