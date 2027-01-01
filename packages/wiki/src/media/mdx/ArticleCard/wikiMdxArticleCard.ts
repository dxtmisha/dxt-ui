import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import articleCardEn from './articleCard.en.mdx'
import articleCardRu from './articleCard.ru.mdx'
import articleCardSlotsEn from './slots.en.mdx'
import articleCardSlotsRu from './slots.ru.mdx'
import articleCardLayoutEn from './layout.en.mdx'
import articleCardLayoutRu from './layout.ru.mdx'

/**
 * MDX files for ArticleCard component
 *
 * MDX файлы для компонента ArticleCard
 */
export const wikiMdxArticleCard: StorybookComponentsMdxItem = {
  name: 'ArticleCard',
  descriptions: {
    articleCard: {
      en: articleCardEn,
      ru: articleCardRu
    },
    slots: {
      en: articleCardSlotsEn,
      ru: articleCardSlotsRu
    },
    layout: {
      en: articleCardLayoutEn,
      ru: articleCardLayoutRu
    }
  }
}
