import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import formattedGeoEn from './formattedGeo.en.mdx'
import formattedGeoRu from './formattedGeo.ru.mdx'
import typeEn from './type.en.mdx'
import typeRu from './type.ru.mdx'

/**
 * MDX files for FormattedGeo component
 *
 * MDX файлы для компонента FormattedGeo
 */
export const wikiMdxFormattedGeo: StorybookComponentsMdxItem = {
  name: 'FormattedGeo',
  descriptions: {
    formattedGeo: {
      en: formattedGeoEn,
      ru: formattedGeoRu
    },
    type: {
      en: typeEn,
      ru: typeRu
    }
  }
}
