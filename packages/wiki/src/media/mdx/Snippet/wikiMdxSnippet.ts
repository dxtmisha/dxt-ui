import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import snippetEn from './snippet.en.mdx'
import snippetRu from './snippet.ru.mdx'
import snippetCodeEn from './code.en.mdx'
import snippetCodeRu from './code.ru.mdx'
import snippetMultilineEn from './multiline.en.mdx'
import snippetMultilineRu from './multiline.ru.mdx'
import snippetFeedbackEn from './feedback.en.mdx'
import snippetFeedbackRu from './feedback.ru.mdx'
import snippetEventCopyEn from './event.copy.en.mdx'
import snippetEventCopyRu from './event.copy.ru.mdx'
import snippetExposeCopyEn from './expose.copy.en.mdx'
import snippetExposeCopyRu from './expose.copy.ru.mdx'

/**
 * MDX files for Snippet component
 *
 * MDX файлы для компонента Snippet
 */
export const wikiMdxSnippet: StorybookComponentsMdxItem = {
  name: 'Snippet',
  descriptions: {
    'snippet': {
      en: snippetEn,
      ru: snippetRu
    },
    'code': {
      en: snippetCodeEn,
      ru: snippetCodeRu
    },
    'multiline': {
      en: snippetMultilineEn,
      ru: snippetMultilineRu
    },
    'feedback': {
      en: snippetFeedbackEn,
      ru: snippetFeedbackRu
    },
    'event.copy': {
      en: snippetEventCopyEn,
      ru: snippetEventCopyRu
    },
    'expose.copy': {
      en: snippetExposeCopyEn,
      ru: snippetExposeCopyRu
    }
  }
}
