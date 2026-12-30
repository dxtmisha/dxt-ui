import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import mapOverlayEn from './mapOverlay.en.mdx'
import mapOverlayRu from './mapOverlay.ru.mdx'
import geometryTypesEn from './geometryTypes.en.mdx'
import geometryTypesRu from './geometryTypes.ru.mdx'

/**
 * MDX files for MapOverlay component.
 *
 * MDX файлы для компонента MapOverlay.
 */
export const wikiMdxMapOverlay: StorybookComponentsMdxItem = {
  name: 'MapOverlay',
  descriptions: {
    mapOverlay: {
      en: mapOverlayEn,
      ru: mapOverlayRu
    },
    geometryTypes: {
      en: geometryTypesEn,
      ru: geometryTypesRu
    }
  }
}
