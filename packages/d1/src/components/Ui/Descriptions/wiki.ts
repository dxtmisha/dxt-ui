import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { DescriptionsWikiData } from './wikiData'

export const DescriptionsWikiStorybook = new WikiStorybook(
  DescriptionsWikiData.component,
  DescriptionsWikiData.props,
  DescriptionsWikiData.defaults,
  DescriptionsWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
