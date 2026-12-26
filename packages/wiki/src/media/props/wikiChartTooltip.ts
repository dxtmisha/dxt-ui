import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChartTooltip object contains descriptions of properties for the ChartTooltip component
 *
 * Объект wikiChartTooltip содержит описание свойств для компонента ChartTooltip
 */
export const wikiChartTooltip: StorybookArgsToList = {
  'chartTooltip.direction': wikiChartInclude.direction,
  'chartTooltip.items': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Explicit tooltip entries overriding injected context items',
        ru: 'Явные элементы подсказки, переопределяющие контекст Chart'
      }
    },
    hide: true
  },
  'chartTooltip.x': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Explicit horizontal position of the tooltip in pixels',
        ru: 'Явная горизонтальная позиция подсказки в пикселях'
      }
    },
    hide: true
  },
  'chartTooltip.y': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Explicit vertical position of the tooltip in pixels',
        ru: 'Явная вертикальная позиция подсказки в пикселях'
      }
    },
    hide: true
  }
}
