import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { HeroWikiData } from './wikiData'

export const HeroWikiStorybook = new WikiStorybook(
  HeroWikiData.component,
  HeroWikiData.props,
  HeroWikiData.defaults,
  HeroWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
