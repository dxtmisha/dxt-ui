import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { FormattedGeoWikiData } from './wikiData'

export const FormattedGeoWikiStorybook = new WikiStorybook(
  FormattedGeoWikiData.component,
  FormattedGeoWikiData.props,
  FormattedGeoWikiData.defaults,
  FormattedGeoWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
