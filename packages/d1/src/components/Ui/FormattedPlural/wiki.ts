import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedPluralWikiData } from './wikiData'

export const FormattedPluralWikiStorybook = new WikiStorybook(
  FormattedPluralWikiData.component,
  FormattedPluralWikiData.props,
  FormattedPluralWikiData.defaults,
  FormattedPluralWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
