import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartEn from './chart.en.mdx'
import chartRu from './chart.ru.mdx'
import emptyAndSkeletonEn from './emptyAndSkeleton.en.mdx'
import emptyAndSkeletonRu from './emptyAndSkeleton.ru.mdx'
import eventFocusChangeEn from './event.focusChange.en.mdx'
import eventFocusChangeRu from './event.focusChange.ru.mdx'
import eventLegendSelectEn from './event.legendSelect.en.mdx'
import eventLegendSelectRu from './event.legendSelect.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'
import gridAndAxesEn from './gridAndAxes.en.mdx'
import gridAndAxesRu from './gridAndAxes.ru.mdx'
import seriesTypesEn from './seriesTypes.en.mdx'
import seriesTypesRu from './seriesTypes.ru.mdx'

/**
 * MDX files for Chart component
 *
 * MDX файлы для компонента Chart
 */
export const wikiMdxChart: StorybookComponentsMdxItem = {
  name: 'Chart',
  descriptions: {
    'chart': {
      en: chartEn,
      ru: chartRu
    },
    'emptyAndSkeleton': {
      en: emptyAndSkeletonEn,
      ru: emptyAndSkeletonRu
    },
    'event.focusChange': {
      en: eventFocusChangeEn,
      ru: eventFocusChangeRu
    },
    'event.legendSelect': {
      en: eventLegendSelectEn,
      ru: eventLegendSelectRu
    },
    'event.select': {
      en: eventSelectEn,
      ru: eventSelectRu
    },
    'gridAndAxes': {
      en: gridAndAxesEn,
      ru: gridAndAxesRu
    },
    'seriesTypes': {
      en: seriesTypesEn,
      ru: seriesTypesRu
    }
  }
}
