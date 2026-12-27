import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import timePickerEn from './timePicker.en.mdx'
import timePickerRu from './timePicker.ru.mdx'
import hourFormatEn from './hourFormat.en.mdx'
import hourFormatRu from './hourFormat.ru.mdx'
import showSecondsEn from './showSeconds.en.mdx'
import showSecondsRu from './showSeconds.ru.mdx'
import limitsEn from './limits.en.mdx'
import limitsRu from './limits.ru.mdx'
import inputModeEn from './inputMode.en.mdx'
import inputModeRu from './inputMode.ru.mdx'
import eventConfirmEn from './event.confirm.en.mdx'
import eventConfirmRu from './event.confirm.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for TimePicker component
 *
 * MDX файлы для компонента TimePicker
 */
export const wikiMdxTimePicker: StorybookComponentsMdxItem = {
  name: 'TimePicker',
  descriptions: {
    'timePicker': { en: timePickerEn, ru: timePickerRu },
    'hourFormat': { en: hourFormatEn, ru: hourFormatRu },
    'showSeconds': { en: showSecondsEn, ru: showSecondsRu },
    'limits': { en: limitsEn, ru: limitsRu },
    'inputMode': { en: inputModeEn, ru: inputModeRu },
    'event.confirm': { en: eventConfirmEn, ru: eventConfirmRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
