import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import clockInputEn from './clockInput.en.mdx'
import clockInputRu from './clockInput.ru.mdx'
import hourFormatEn from './hourFormat.en.mdx'
import hourFormatRu from './hourFormat.ru.mdx'
import showSecondsEn from './showSeconds.en.mdx'
import showSecondsRu from './showSeconds.ru.mdx'
import modeEn from './mode.en.mdx'
import modeRu from './mode.ru.mdx'
import limitsEn from './limits.en.mdx'
import limitsRu from './limits.ru.mdx'
import eventValidityEn from './event.validity.en.mdx'
import eventValidityRu from './event.validity.ru.mdx'
import eventEnterEn from './event.enter.en.mdx'
import eventEnterRu from './event.enter.ru.mdx'
import eventUpdateViewEn from './event.updateView.en.mdx'
import eventUpdateViewRu from './event.updateView.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for ClockInput component
 *
 * MDX файлы для компонента ClockInput
 */
export const wikiMdxClockInput: StorybookComponentsMdxItem = {
  name: 'ClockInput',
  descriptions: {
    'clockInput': { en: clockInputEn, ru: clockInputRu },
    'hourFormat': { en: hourFormatEn, ru: hourFormatRu },
    'showSeconds': { en: showSecondsEn, ru: showSecondsRu },
    'mode': { en: modeEn, ru: modeRu },
    'limits': { en: limitsEn, ru: limitsRu },
    'event.validity': { en: eventValidityEn, ru: eventValidityRu },
    'event.enter': { en: eventEnterEn, ru: eventEnterRu },
    'event.updateView': { en: eventUpdateViewEn, ru: eventUpdateViewRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
