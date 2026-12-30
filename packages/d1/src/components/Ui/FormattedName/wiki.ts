import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedNameWikiData } from './wikiData'

export const FormattedNameWikiStorybook = new WikiStorybook(
  FormattedNameWikiData.component,
  FormattedNameWikiData.props,
  FormattedNameWikiData.defaults,
  FormattedNameWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
