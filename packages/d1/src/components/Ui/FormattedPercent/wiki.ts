import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedPercentWikiData } from './wikiData'

export const FormattedPercentWikiStorybook = new WikiStorybook(
  FormattedPercentWikiData.component,
  FormattedPercentWikiData.props,
  FormattedPercentWikiData.defaults,
  FormattedPercentWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
