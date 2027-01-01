import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import tickerEn from './ticker.en.mdx'
import tickerRu from './ticker.ru.mdx'
import tickerSlotsEn from './slots.en.mdx'
import tickerSlotsRu from './slots.ru.mdx'
import tickerEventUpdatePausedEn from './event.updatePaused.en.mdx'
import tickerEventUpdatePausedRu from './event.updatePaused.ru.mdx'

/**
 * MDX files for Ticker component
 *
 * MDX файлы для компонента Ticker
 */
export const wikiMdxTicker: StorybookComponentsMdxItem = {
  name: 'Ticker',
  descriptions: {
    ticker: {
      en: tickerEn,
      ru: tickerRu
    },
    slots: {
      en: tickerSlotsEn,
      ru: tickerSlotsRu
    },
    'event.updatePaused': {
      en: tickerEventUpdatePausedEn,
      ru: tickerEventUpdatePausedRu
    }
  }
}
