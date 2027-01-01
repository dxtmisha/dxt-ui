import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import articleMetaEn from './articleMeta.en.mdx'
import articleMetaRu from './articleMeta.ru.mdx'
import articleMetaSlotsEn from './slots.en.mdx'
import articleMetaSlotsRu from './slots.ru.mdx'

/**
 * MDX files for ArticleMeta component
 *
 * MDX файлы для компонента ArticleMeta
 */
export const wikiMdxArticleMeta: StorybookComponentsMdxItem = {
  name: 'ArticleMeta',
  descriptions: {
    articleMeta: {
      en: articleMetaEn,
      ru: articleMetaRu
    },
    slots: {
      en: articleMetaSlotsEn,
      ru: articleMetaSlotsRu
    }
  }
}
