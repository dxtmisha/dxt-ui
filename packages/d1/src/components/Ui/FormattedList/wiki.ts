import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedListWikiData } from './wikiData'

export const FormattedListWikiStorybook = new WikiStorybook(
  FormattedListWikiData.component,
  FormattedListWikiData.props,
  FormattedListWikiData.defaults,
  FormattedListWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
