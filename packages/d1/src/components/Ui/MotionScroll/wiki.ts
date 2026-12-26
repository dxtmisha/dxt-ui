import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MotionScrollWikiData } from './wikiData'

export const MotionScrollWikiStorybook = new WikiStorybook(
  MotionScrollWikiData.component,
  MotionScrollWikiData.props,
  MotionScrollWikiData.defaults,
  MotionScrollWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
