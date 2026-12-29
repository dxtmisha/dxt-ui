import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { CardMediaWikiData } from './wikiData'

export const CardMediaWikiStorybook = new WikiStorybook(
  CardMediaWikiData.component,
  CardMediaWikiData.props,
  CardMediaWikiData.defaults,
  CardMediaWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
