import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import exposeGetElementEn from './expose.getElement.en.mdx'
import exposeGetElementRu from './expose.getElement.ru.mdx'
import exposeToSelectedEn from './expose.toSelected.en.mdx'
import exposeToSelectedRu from './expose.toSelected.ru.mdx'
import horizontalScrollEn from './horizontalScroll.en.mdx'
import horizontalScrollRu from './horizontalScroll.ru.mdx'
import selectedEn from './selected.en.mdx'
import selectedRu from './selected.ru.mdx'

/**
 * MDX files for HorizontalScroll component
 *
 * MDX файлы для компонента HorizontalScroll
 */
export const wikiMdxHorizontalScroll: StorybookComponentsMdxItem = {
  name: 'HorizontalScroll',
  descriptions: {
    'expose.getElement': {
      en: exposeGetElementEn,
      ru: exposeGetElementRu
    },
    'expose.toSelected': {
      en: exposeToSelectedEn,
      ru: exposeToSelectedRu
    },
    'horizontalScroll': {
      en: horizontalScrollEn,
      ru: horizontalScrollRu
    },
    'selected': {
      en: selectedEn,
      ru: selectedRu
    }
  }
}
