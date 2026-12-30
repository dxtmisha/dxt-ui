import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedFileSizeWikiData } from './wikiData'

export const FormattedFileSizeWikiStorybook = new WikiStorybook(
  FormattedFileSizeWikiData.component,
  FormattedFileSizeWikiData.props,
  FormattedFileSizeWikiData.defaults,
  FormattedFileSizeWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
