import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * Descriptions of properties for the ChartSeriesLollipop component
 *
 * Описания свойств для компонента ChartSeriesLollipop
 */
export const wikiChartSeriesLollipop: StorybookArgsToList = {
  'chartSeriesLollipop.coloredLabel': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies the active series palette color to value labels',
        ru: 'Применяет цвет палитры серии к подписям значений'
      }
    },
    hide: true
  },
  'chartSeriesLollipop.data': wikiChartInclude.data,
  'chartSeriesLollipop.direction': wikiChartInclude.direction,
  'chartSeriesLollipop.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesLollipop.gridLines': wikiChartInclude.gridLines,
  'chartSeriesLollipop.labelVisibility': wikiChartInclude.labelVisibility,
  'chartSeriesLollipop.maxX': wikiChartInclude.maxX,
  'chartSeriesLollipop.maxY': wikiChartInclude.maxY,
  'chartSeriesLollipop.minX': wikiChartInclude.minX,
  'chartSeriesLollipop.minY': wikiChartInclude.minY,
  'chartSeriesLollipop.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesLollipop.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesLollipop.paddingX': wikiChartInclude.paddingX,
  'chartSeriesLollipop.paddingY': wikiChartInclude.paddingY,
  'chartSeriesLollipop.pointSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Endpoint circle marker diameter in pixels',
        ru: 'Диаметр круглого маркера на конце ножки в пикселях'
      }
    },
    hide: true
  },
  'chartSeriesLollipop.pointStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['filled', 'tinted', 'outlined'],
      description: {
        en: 'Fill and outline visual style for endpoint markers',
        ru: 'Визуальный стиль заливки и обводки маркеров'
      }
    },
    hide: true
  },
  'chartSeriesLollipop.resolution': wikiChartInclude.resolution,
  'chartSeriesLollipop.stackedX': wikiChartInclude.stackedX,
  'chartSeriesLollipop.stackedY': wikiChartInclude.stackedY,
  'chartSeriesLollipop.stemWidth': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Stem stroke thickness in CSS pixels',
        ru: 'Толщина линии ножки в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesLollipop.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesLollipop.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesLollipop.tickRounding': wikiChartInclude.tickRounding
}
