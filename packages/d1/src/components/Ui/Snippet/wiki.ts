import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { SnippetWikiData } from './wikiData'

export const SnippetWikiStorybook = new WikiStorybook(
  SnippetWikiData.component,
  SnippetWikiData.props,
  SnippetWikiData.defaults,
  SnippetWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
