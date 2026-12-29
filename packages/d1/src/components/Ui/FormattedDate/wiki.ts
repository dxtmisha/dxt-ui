import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedDateWikiData } from './wikiData'

export const FormattedDateWikiStorybook = new WikiStorybook(
  FormattedDateWikiData.component,
  FormattedDateWikiData.props,
  FormattedDateWikiData.defaults,
  FormattedDateWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
