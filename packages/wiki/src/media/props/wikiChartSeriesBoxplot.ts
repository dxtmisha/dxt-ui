import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * Descriptions of properties for the ChartSeriesBoxplot component
 *
 * Описания свойств для компонента ChartSeriesBoxplot
 */
export const wikiChartSeriesBoxplot: StorybookArgsToList = {
  'chartSeriesBoxplot.borderRadius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'IQR box corner radius in CSS pixels',
        ru: 'Радиус скругления углов ящика IQR в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesBoxplot.boxStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['tinted', 'filled', 'outlined'],
      description: {
        en: 'Visual fill style for IQR boxes',
        ru: 'Визуальный стиль заливки ящиков IQR'
      }
    },
    hide: true
  },
  'chartSeriesBoxplot.data': wikiChartInclude.data,
  'chartSeriesBoxplot.direction': wikiChartInclude.direction,
  'chartSeriesBoxplot.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesBoxplot.gridLines': wikiChartInclude.gridLines,
  'chartSeriesBoxplot.maxSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Maximum IQR box width in CSS pixels',
        ru: 'Максимальная ширина ящика IQR в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesBoxplot.maxX': wikiChartInclude.maxX,
  'chartSeriesBoxplot.maxY': wikiChartInclude.maxY,
  'chartSeriesBoxplot.minX': wikiChartInclude.minX,
  'chartSeriesBoxplot.minY': wikiChartInclude.minY,
  'chartSeriesBoxplot.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesBoxplot.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesBoxplot.paddingX': wikiChartInclude.paddingX,
  'chartSeriesBoxplot.paddingY': wikiChartInclude.paddingY,
  'chartSeriesBoxplot.resolution': wikiChartInclude.resolution,
  'chartSeriesBoxplot.showOutliers': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays outlier circle markers beyond whiskers',
        ru: 'Отображает маркеры выбросов за пределами усов'
      }
    },
    hide: true
  },
  'chartSeriesBoxplot.stackedX': wikiChartInclude.stackedX,
  'chartSeriesBoxplot.stackedY': wikiChartInclude.stackedY,
  'chartSeriesBoxplot.strokeWidth': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Whisker and box outline stroke thickness in CSS pixels',
        ru: 'Толщина линий усов и обводки ящика в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesBoxplot.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesBoxplot.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesBoxplot.tickRounding': wikiChartInclude.tickRounding
}
