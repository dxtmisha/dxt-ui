import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import tableOfContentsEn from './tableOfContents.en.mdx'
import tableOfContentsRu from './tableOfContents.ru.mdx'
import tableOfContentsSlotsEn from './slots.en.mdx'
import tableOfContentsSlotsRu from './slots.ru.mdx'
import tableOfContentsEventUpdateSelectedEn from './event.updateSelected.en.mdx'
import tableOfContentsEventUpdateSelectedRu from './event.updateSelected.ru.mdx'

/**
 * MDX files for TableOfContents component
 *
 * MDX файлы для компонента TableOfContents
 */
export const wikiMdxTableOfContents: StorybookComponentsMdxItem = {
  name: 'TableOfContents',
  descriptions: {
    tableOfContents: {
      en: tableOfContentsEn,
      ru: tableOfContentsRu
    },
    slots: {
      en: tableOfContentsSlotsEn,
      ru: tableOfContentsSlotsRu
    },
    'event.updateSelected': {
      en: tableOfContentsEventUpdateSelectedEn,
      ru: tableOfContentsEventUpdateSelectedRu
    }
  }
}
