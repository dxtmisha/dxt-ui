import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * Descriptions of properties for the ChartSeriesRange component
 *
 * Описания свойств для компонента ChartSeriesRange
 */
export const wikiChartSeriesRange: StorybookArgsToList = {
  'chartSeriesRange.areaStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['tinted', 'soft', 'gradient', 'filled'],
      description: {
        en: 'Fill appearance for the range band area',
        ru: 'Стиль заливки полосы диапазона'
      }
    },
    hide: true
  },
  'chartSeriesRange.connectNulls': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Bridges null gaps with continuous band segments instead of splitting',
        ru: 'Соединяет пропуски (null) непрерывной полосой вместо разрыва'
      }
    },
    hide: true
  },
  'chartSeriesRange.curve': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['smooth', 'linear', 'step', 'stepBefore', 'stepAfter'],
      description: {
        en: 'Curve interpolation mode for upper and lower band edges',
        ru: 'Режим интерполяции верхней и нижней границ полосы'
      }
    },
    hide: true
  },
  'chartSeriesRange.data': wikiChartInclude.data,
  'chartSeriesRange.direction': wikiChartInclude.direction,
  'chartSeriesRange.gridLines': wikiChartInclude.gridLines,
  'chartSeriesRange.lineStyle': wikiChartInclude.lineStyle,
  'chartSeriesRange.maxX': wikiChartInclude.maxX,
  'chartSeriesRange.maxY': wikiChartInclude.maxY,
  'chartSeriesRange.minX': wikiChartInclude.minX,
  'chartSeriesRange.minY': wikiChartInclude.minY,
  'chartSeriesRange.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesRange.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesRange.paddingX': wikiChartInclude.paddingX,
  'chartSeriesRange.paddingY': wikiChartInclude.paddingY,
  'chartSeriesRange.resolution': wikiChartInclude.resolution,
  'chartSeriesRange.showBoundaries': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders upper and lower boundary stroke lines along the band',
        ru: 'Отображает верхнюю и нижнюю граничные линии вдоль полосы'
      }
    },
    hide: true
  },
  'chartSeriesRange.stackedX': wikiChartInclude.stackedX,
  'chartSeriesRange.stackedY': wikiChartInclude.stackedY,
  'chartSeriesRange.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesRange.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesRange.tickRounding': wikiChartInclude.tickRounding
}
