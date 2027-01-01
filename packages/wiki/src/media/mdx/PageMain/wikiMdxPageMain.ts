import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import pageMainEn from './pageMain.en.mdx'
import pageMainRu from './pageMain.ru.mdx'

/**
 * MDX files for PageMain component
 *
 * MDX файлы для компонента PageMain
 */
export const wikiMdxPageMain: StorybookComponentsMdxItem = {
  name: 'PageMain',
  descriptions: {
    pageMain: {
      en: pageMainEn,
      ru: pageMainRu
    }
  }
}
