import { WikiStorybook } from '@dxtmisha/wiki'
import { wiki, wikiDescriptions } from '@dxtmisha/wiki/media'

import { NotificationListWikiData } from './wikiData'

export const NotificationListWikiStorybook = new WikiStorybook(
  NotificationListWikiData.component,
  NotificationListWikiData.props,
  NotificationListWikiData.defaults,
  NotificationListWikiData.wikiDesign,
  wiki,
  wikiDescriptions
)
