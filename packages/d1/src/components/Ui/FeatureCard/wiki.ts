import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FeatureCardWikiData } from './wikiData'

export const FeatureCardWikiStorybook = new WikiStorybook(
  FeatureCardWikiData.component,
  FeatureCardWikiData.props,
  FeatureCardWikiData.defaults,
  FeatureCardWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
