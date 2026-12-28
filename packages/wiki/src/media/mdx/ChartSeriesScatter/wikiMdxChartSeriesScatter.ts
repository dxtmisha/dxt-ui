import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartSeriesScatterEn from './chartSeriesScatter.en.mdx'
import chartSeriesScatterRu from './chartSeriesScatter.ru.mdx'
import shapesEn from './shapes.en.mdx'
import shapesRu from './shapes.ru.mdx'
import bubbleAndStylesEn from './bubbleAndStyles.en.mdx'
import bubbleAndStylesRu from './bubbleAndStyles.ru.mdx'

/**
 * MDX files for ChartSeriesScatter component
 *
 * MDX файлы для компонента ChartSeriesScatter
 */
export const wikiMdxChartSeriesScatter: StorybookComponentsMdxItem = {
  name: 'ChartSeriesScatter',
  descriptions: {
    chartSeriesScatter: {
      en: chartSeriesScatterEn,
      ru: chartSeriesScatterRu
    },
    shapes: {
      en: shapesEn,
      ru: shapesRu
    },
    bubbleAndStyles: {
      en: bubbleAndStylesEn,
      ru: bubbleAndStylesRu
    }
  }
}
