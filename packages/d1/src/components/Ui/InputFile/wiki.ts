import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { InputFileWikiData } from './wikiData'

export const InputFileWikiStorybook = new WikiStorybook(
  InputFileWikiData.component,
  InputFileWikiData.props,
  InputFileWikiData.defaults,
  InputFileWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
