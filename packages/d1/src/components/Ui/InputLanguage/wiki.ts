import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { InputLanguageWikiData } from './wikiData'

export const InputLanguageWikiStorybook = new WikiStorybook(
  InputLanguageWikiData.component,
  InputLanguageWikiData.props,
  InputLanguageWikiData.defaults,
  InputLanguageWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
