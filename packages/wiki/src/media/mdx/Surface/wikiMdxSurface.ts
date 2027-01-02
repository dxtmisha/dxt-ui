import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import surfaceInverseEn from './inverse.en.mdx'
import surfaceInverseRu from './inverse.ru.mdx'
import surfaceEn from './surface.en.mdx'
import surfaceRu from './surface.ru.mdx'

/**
 * MDX files for Surface component
 *
 * MDX файлы для компонента Surface
 */
export const wikiMdxSurface: StorybookComponentsMdxItem = {
  name: 'Surface',
  descriptions: {
    surface: {
      en: surfaceEn,
      ru: surfaceRu
    },
    inverse: {
      en: surfaceInverseEn,
      ru: surfaceInverseRu
    }
  }
}
