import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { SelectionCardWikiData } from './wikiData'

export const SelectionCardWikiStorybook = new WikiStorybook(
  SelectionCardWikiData.component,
  SelectionCardWikiData.props,
  SelectionCardWikiData.defaults,
  SelectionCardWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
