import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import mapControlZoomEn from './mapControlZoom.en.mdx'
import mapControlZoomRu from './mapControlZoom.ru.mdx'
import directionAndLevelEn from './directionAndLevel.en.mdx'
import directionAndLevelRu from './directionAndLevel.ru.mdx'
import eventZoomInEn from './event.zoomIn.en.mdx'
import eventZoomInRu from './event.zoomIn.ru.mdx'
import eventZoomOutEn from './event.zoomOut.en.mdx'
import eventZoomOutRu from './event.zoomOut.ru.mdx'

/**
 * MDX files for MapControlZoom component.
 *
 * MDX файлы для компонента MapControlZoom.
 */
export const wikiMdxMapControlZoom: StorybookComponentsMdxItem = {
  name: 'MapControlZoom',
  descriptions: {
    'mapControlZoom': {
      en: mapControlZoomEn,
      ru: mapControlZoomRu
    },
    'directionAndLevel': {
      en: directionAndLevelEn,
      ru: directionAndLevelRu
    },
    'event.zoomIn': {
      en: eventZoomInEn,
      ru: eventZoomInRu
    },
    'event.zoomOut': {
      en: eventZoomOutEn,
      ru: eventZoomOutRu
    }
  }
}
