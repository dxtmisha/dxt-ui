import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartSeriesCandlestickEn from './chartSeriesCandlestick.en.mdx'
import chartSeriesCandlestickRu from './chartSeriesCandlestick.ru.mdx'

/**
 * MDX files for ChartSeriesCandlestick component
 *
 * MDX файлы для компонента ChartSeriesCandlestick
 */
export const wikiMdxChartSeriesCandlestick: StorybookComponentsMdxItem = {
  name: 'ChartSeriesCandlestick',
  descriptions: {
    chartSeriesCandlestick: {
      en: chartSeriesCandlestickEn,
      ru: chartSeriesCandlestickRu
    }
  }
}
