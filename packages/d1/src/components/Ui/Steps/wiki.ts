import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { StepsWikiData } from './wikiData'

export const StepsWikiStorybook = new WikiStorybook(
  StepsWikiData.component,
  StepsWikiData.props,
  StepsWikiData.defaults,
  StepsWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
