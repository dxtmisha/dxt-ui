import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import selectionCardEn from './selectionCard.en.mdx'
import selectionCardRu from './selectionCard.ru.mdx'
import selectionCardRadioGroupEn from './radioGroup.en.mdx'
import selectionCardRadioGroupRu from './radioGroup.ru.mdx'
import selectionCardCheckboxGroupEn from './checkboxGroup.en.mdx'
import selectionCardCheckboxGroupRu from './checkboxGroup.ru.mdx'
import selectionCardLayoutsEn from './layouts.en.mdx'
import selectionCardLayoutsRu from './layouts.ru.mdx'

/**
 * MDX files for SelectionCard component
 *
 * MDX файлы для компонента SelectionCard
 */
export const wikiMdxSelectionCard: StorybookComponentsMdxItem = {
  name: 'SelectionCard',
  descriptions: {
    selectionCard: {
      en: selectionCardEn,
      ru: selectionCardRu
    },
    radioGroup: {
      en: selectionCardRadioGroupEn,
      ru: selectionCardRadioGroupRu
    },
    checkboxGroup: {
      en: selectionCardCheckboxGroupEn,
      ru: selectionCardCheckboxGroupRu
    },
    layouts: {
      en: selectionCardLayoutsEn,
      ru: selectionCardLayoutsRu
    }
  }
}
