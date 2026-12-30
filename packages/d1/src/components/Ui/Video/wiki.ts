import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { VideoWikiData } from './wikiData'

export const VideoWikiStorybook = new WikiStorybook(
  VideoWikiData.component,
  VideoWikiData.props,
  VideoWikiData.defaults,
  VideoWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
