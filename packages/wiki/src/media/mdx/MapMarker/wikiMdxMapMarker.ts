import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import mapMarkerEn from './mapMarker.en.mdx'
import mapMarkerRu from './mapMarker.ru.mdx'
import declarativeMarkerEn from './declarativeMarker.en.mdx'
import declarativeMarkerRu from './declarativeMarker.ru.mdx'
import eventClickEn from './event.click.en.mdx'
import eventClickRu from './event.click.ru.mdx'
import eventDragEndEn from './event.dragEnd.en.mdx'
import eventDragEndRu from './event.dragEnd.ru.mdx'

/**
 * MDX files for MapMarker component.
 *
 * MDX файлы для компонента MapMarker.
 */
export const wikiMdxMapMarker: StorybookComponentsMdxItem = {
  name: 'MapMarker',
  descriptions: {
    'mapMarker': {
      en: mapMarkerEn,
      ru: mapMarkerRu
    },
    'declarativeMarker': {
      en: declarativeMarkerEn,
      ru: declarativeMarkerRu
    },
    'event.click': {
      en: eventClickEn,
      ru: eventClickRu
    },
    'event.dragEnd': {
      en: eventDragEndEn,
      ru: eventDragEndRu
    }
  }
}
