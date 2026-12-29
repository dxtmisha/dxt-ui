import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import quantityAlwaysOpenEn from './alwaysOpen.en.mdx'
import quantityAlwaysOpenRu from './alwaysOpen.ru.mdx'
import quantityDecimalEn from './decimal.en.mdx'
import quantityDecimalRu from './decimal.ru.mdx'
import quantityEditableEn from './editable.en.mdx'
import quantityEditableRu from './editable.ru.mdx'
import quantityEventAddEn from './event.add.en.mdx'
import quantityEventAddRu from './event.add.ru.mdx'
import quantityEventChangeEn from './event.change.en.mdx'
import quantityEventChangeRu from './event.change.ru.mdx'
import quantityEventDecrementEn from './event.decrement.en.mdx'
import quantityEventDecrementRu from './event.decrement.ru.mdx'
import quantityEventIncrementEn from './event.increment.en.mdx'
import quantityEventIncrementRu from './event.increment.ru.mdx'
import quantityEventRemoveEn from './event.remove.en.mdx'
import quantityEventRemoveRu from './event.remove.ru.mdx'
import quantityEn from './quantity.en.mdx'
import quantityRu from './quantity.ru.mdx'
import quantitySlotsEn from './slots.en.mdx'
import quantitySlotsRu from './slots.ru.mdx'

/**
 * MDX files for Quantity component
 *
 * MDX файлы для компонента Quantity
 */
export const wikiMdxQuantity: StorybookComponentsMdxItem = {
  name: 'Quantity',
  descriptions: {
    'quantity': {
      en: quantityEn,
      ru: quantityRu
    },
    'decimal': {
      en: quantityDecimalEn,
      ru: quantityDecimalRu
    },
    'alwaysOpen': {
      en: quantityAlwaysOpenEn,
      ru: quantityAlwaysOpenRu
    },
    'editable': {
      en: quantityEditableEn,
      ru: quantityEditableRu
    },
    'slots': {
      en: quantitySlotsEn,
      ru: quantitySlotsRu
    },
    'event.add': {
      en: quantityEventAddEn,
      ru: quantityEventAddRu
    },
    'event.change': {
      en: quantityEventChangeEn,
      ru: quantityEventChangeRu
    },
    'event.decrement': {
      en: quantityEventDecrementEn,
      ru: quantityEventDecrementRu
    },
    'event.increment': {
      en: quantityEventIncrementEn,
      ru: quantityEventIncrementRu
    },
    'event.remove': {
      en: quantityEventRemoveEn,
      ru: quantityEventRemoveRu
    }
  }
}
