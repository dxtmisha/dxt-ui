import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { MotionFadeWikiData } from './wikiData'

export const MotionFadeWikiStorybook = new WikiStorybook(
  MotionFadeWikiData.component,
  MotionFadeWikiData.props,
  MotionFadeWikiData.defaults,
  MotionFadeWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
