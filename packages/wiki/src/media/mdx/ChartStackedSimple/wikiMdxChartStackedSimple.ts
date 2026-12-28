import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartStackedSimpleEn from './chartStackedSimple.en.mdx'
import chartStackedSimpleRu from './chartStackedSimple.ru.mdx'
import sizesAndOptionsEn from './sizesAndOptions.en.mdx'
import sizesAndOptionsRu from './sizesAndOptions.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'

/**
 * MDX files for ChartStackedSimple component
 *
 * MDX файлы для компонента ChartStackedSimple
 */
export const wikiMdxChartStackedSimple: StorybookComponentsMdxItem = {
  name: 'ChartStackedSimple',
  descriptions: {
    'chartStackedSimple': {
      en: chartStackedSimpleEn,
      ru: chartStackedSimpleRu
    },
    'sizesAndOptions': {
      en: sizesAndOptionsEn,
      ru: sizesAndOptionsRu
    },
    'event.select': {
      en: eventSelectEn,
      ru: eventSelectRu
    }
  }
}
