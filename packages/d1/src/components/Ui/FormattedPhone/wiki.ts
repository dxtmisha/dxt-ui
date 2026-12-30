import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedPhoneWikiData } from './wikiData'

export const FormattedPhoneWikiStorybook = new WikiStorybook(
  FormattedPhoneWikiData.component,
  FormattedPhoneWikiData.props,
  FormattedPhoneWikiData.defaults,
  FormattedPhoneWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
