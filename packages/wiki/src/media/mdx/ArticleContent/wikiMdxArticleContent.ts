import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import articleContentEn from './articleContent.en.mdx'
import articleContentRu from './articleContent.ru.mdx'
import articleContentSlotsEn from './slots.en.mdx'
import articleContentSlotsRu from './slots.ru.mdx'
import articleContentSanitizeHtmlEn from './sanitizeHtml.en.mdx'
import articleContentSanitizeHtmlRu from './sanitizeHtml.ru.mdx'

/**
 * MDX files for ArticleContent component
 *
 * MDX файлы для компонента ArticleContent
 */
export const wikiMdxArticleContent: StorybookComponentsMdxItem = {
  name: 'ArticleContent',
  descriptions: {
    articleContent: {
      en: articleContentEn,
      ru: articleContentRu
    },
    slots: {
      en: articleContentSlotsEn,
      ru: articleContentSlotsRu
    },
    sanitizeHtml: {
      en: articleContentSanitizeHtmlEn,
      ru: articleContentSanitizeHtmlRu
    }
  }
}
