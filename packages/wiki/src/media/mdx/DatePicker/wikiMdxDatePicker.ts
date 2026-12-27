import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import datePickerEn from './datePicker.en.mdx'
import datePickerRu from './datePicker.ru.mdx'
import rangeEn from './range.en.mdx'
import rangeRu from './range.ru.mdx'
import inputModeEn from './inputMode.en.mdx'
import inputModeRu from './inputMode.ru.mdx'
import eventConfirmEn from './event.confirm.en.mdx'
import eventConfirmRu from './event.confirm.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for DatePicker component
 *
 * MDX файлы для компонента DatePicker
 */
export const wikiMdxDatePicker: StorybookComponentsMdxItem = {
  name: 'DatePicker',
  descriptions: {
    'datePicker': { en: datePickerEn, ru: datePickerRu },
    'range': { en: rangeEn, ru: rangeRu },
    'inputMode': { en: inputModeEn, ru: inputModeRu },
    'event.confirm': { en: eventConfirmEn, ru: eventConfirmRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
