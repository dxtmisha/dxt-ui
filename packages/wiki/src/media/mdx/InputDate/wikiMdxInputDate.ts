import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputDateEn from './inputDate.en.mdx'
import inputDateRu from './inputDate.ru.mdx'
import rangeEn from './range.en.mdx'
import rangeRu from './range.ru.mdx'
import eventConfirmEn from './event.confirm.en.mdx'
import eventConfirmRu from './event.confirm.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for InputDate component
 *
 * MDX файлы для компонента InputDate
 */
export const wikiMdxInputDate: StorybookComponentsMdxItem = {
  name: 'InputDate',
  descriptions: {
    'inputDate': { en: inputDateEn, ru: inputDateRu },
    'range': { en: rangeEn, ru: rangeRu },
    'event.confirm': { en: eventConfirmEn, ru: eventConfirmRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
