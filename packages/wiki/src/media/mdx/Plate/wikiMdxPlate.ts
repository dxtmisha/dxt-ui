import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inverseEn from './inverse.en.mdx'
import inverseRu from './inverse.ru.mdx'
import overImageEn from './overImage.en.mdx'
import overImageRu from './overImage.ru.mdx'
import plateEn from './plate.en.mdx'
import plateRu from './plate.ru.mdx'
import tagEn from './tag.en.mdx'
import tagRu from './tag.ru.mdx'

/**
 * MDX files for Plate component
 *
 * MDX файлы для компонента Plate
 */
export const wikiMdxPlate: StorybookComponentsMdxItem = {
  name: 'Plate',
  descriptions: {
    inverse: {
      en: inverseEn,
      ru: inverseRu
    },
    overImage: {
      en: overImageEn,
      ru: overImageRu
    },
    plate: {
      en: plateEn,
      ru: plateRu
    },
    tag: {
      en: tagEn,
      ru: tagRu
    }
  }
}
