import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChartSeriesBar object contains descriptions of properties for the ChartSeriesBar component
 *
 * Объект wikiChartSeriesBar содержит описание свойств для компонента ChartSeriesBar
 */
export const wikiChartSeriesBar: StorybookArgsToList = {
  'chartSeriesBar.barStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['filled', 'tinted', 'gradient'],
      description: {
        en: 'Fill style for bar chart series',
        ru: 'Стиль заливки столбчатой серии'
      }
    },
    hide: true
  },
  'chartSeriesBar.coloredLabel': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Whether bar value labels inherit the series color',
        ru: 'Окрашивать ли подписи значений столбцов в цвет серии'
      }
    },
    hide: true
  },
  'chartSeriesBar.data': wikiChartInclude.data,
  'chartSeriesBar.direction': wikiChartInclude.direction,
  'chartSeriesBar.floating': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables floating range bar style',
        ru: 'Включает стиль плавающих диапазонных столбцов'
      }
    },
    hide: true
  },
  'chartSeriesBar.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesBar.gridLines': wikiChartInclude.gridLines,
  'chartSeriesBar.labelVisibility': wikiChartInclude.labelVisibility,
  'chartSeriesBar.maxSize': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: ['string', 'number'],
      description: {
        en: 'Maximum bar thickness (CSS length or number in pixels)',
        ru: 'Максимальная толщина столбца (CSS-длина или число в пикселях)'
      }
    },
    hide: true
  },
  'chartSeriesBar.maxX': wikiChartInclude.maxX,
  'chartSeriesBar.maxY': wikiChartInclude.maxY,
  'chartSeriesBar.minX': wikiChartInclude.minX,
  'chartSeriesBar.minY': wikiChartInclude.minY,
  'chartSeriesBar.overlaid': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Overlays sibling bars on top of each other instead of side by side',
        ru: 'Накладывает соседние столбцы друг на друга вместо размещения рядом'
      }
    },
    hide: true
  },
  'chartSeriesBar.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesBar.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesBar.paddingX': wikiChartInclude.paddingX,
  'chartSeriesBar.paddingY': wikiChartInclude.paddingY,
  'chartSeriesBar.resolution': wikiChartInclude.resolution,
  'chartSeriesBar.showConnectors': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Shows connector lines between consecutive bars',
        ru: 'Отображает соединительные линии между соседними столбцами'
      }
    },
    hide: true
  },
  'chartSeriesBar.showTrack': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders a full-axis neutral background track behind each bar',
        ru: 'Отображает нейтральную фоновую подложку на всю длину оси позади каждого столбца'
      }
    },
    hide: true
  },
  'chartSeriesBar.stackedX': wikiChartInclude.stackedX,
  'chartSeriesBar.stackedY': wikiChartInclude.stackedY,
  'chartSeriesBar.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesBar.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesBar.tickRounding': wikiChartInclude.tickRounding
}
