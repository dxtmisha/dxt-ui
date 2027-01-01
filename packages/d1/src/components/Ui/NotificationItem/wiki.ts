import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { NotificationItemWikiData } from './wikiData'

export const NotificationItemWikiStorybook = new WikiStorybook(
  NotificationItemWikiData.component,
  NotificationItemWikiData.props,
  NotificationItemWikiData.defaults,
  NotificationItemWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
