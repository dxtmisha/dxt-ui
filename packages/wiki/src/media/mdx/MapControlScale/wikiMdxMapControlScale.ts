import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import mapControlScaleEn from './mapControlScale.en.mdx'
import mapControlScaleRu from './mapControlScale.ru.mdx'
import unitsAndZoomEn from './unitsAndZoom.en.mdx'
import unitsAndZoomRu from './unitsAndZoom.ru.mdx'

/**
 * MDX files for MapControlScale component.
 *
 * MDX файлы для компонента MapControlScale.
 */
export const wikiMdxMapControlScale: StorybookComponentsMdxItem = {
  name: 'MapControlScale',
  descriptions: {
    mapControlScale: {
      en: mapControlScaleEn,
      ru: mapControlScaleRu
    },
    unitsAndZoom: {
      en: unitsAndZoomEn,
      ru: unitsAndZoomRu
    }
  }
}
