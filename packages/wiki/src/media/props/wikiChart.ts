import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChart object contains descriptions of properties for the Chart component
 *
 * Объект wikiChart содержит описание свойств для компонента Chart
 */
export const wikiChart: StorybookArgsToList = {
  'chart.auto': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Positions the chart absolutely (inset: 0) so width and height adapt to the parent container',
        ru: 'Абсолютно позиционирует график (inset: 0), адаптируя ширину и высоту под родительский контейнер'
      }
    },
    hide: true
  },
  'chart.axisVisibility': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['all', 'x', 'y', 'none'],
      description: {
        en: 'Visibility selector for X and Y axis labels',
        ru: 'Селектор видимости подписей осей X и Y'
      }
    },
    hide: true
  },
  'chart.data': wikiChartInclude.data,
  'chart.denseThreshold': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Point count threshold triggering dense label hiding',
        ru: 'Порог количества точек для плотного режима скрытия подписей'
      }
    },
    hide: true
  },
  'chart.direction': wikiChartInclude.direction,
  'chart.gridLines': wikiChartInclude.gridLines,
  'chart.gridLineStyle': wikiChartInclude.lineStyle,
  'chart.gridVisibility': wikiChartInclude.gridVisibility,
  'chart.groupTooltip': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Aggregates sibling series points into a single tooltip',
        ru: 'Группирует точки соседних серий в одной подсказке'
      }
    },
    hide: true
  },
  'chart.labelCollisionGap': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Minimum spacing in pixels before overlapping labels hide',
        ru: 'Минимальный зазор в пикселях при скрытии пересекающихся подписей'
      }
    },
    hide: true
  },
  'chart.labelVisibility': wikiChartInclude.labelVisibility,
  'chart.maxX': wikiChartInclude.maxX,
  'chart.maxY': wikiChartInclude.maxY,
  'chart.minX': wikiChartInclude.minX,
  'chart.minY': wikiChartInclude.minY,
  'chart.paddingTop': wikiChartInclude.paddingTop,
  'chart.maxPoints': wikiChartInclude.maxPoints,
  'chart.paddingX': wikiChartInclude.paddingX,
  'chart.paddingY': wikiChartInclude.paddingY,
  'chart.pointVisibility': wikiChartInclude.pointVisibility,
  'chart.resolution': wikiChartInclude.resolution,
  'chart.showBaseline': wikiChartInclude.showBaseline,
  'chart.showLegend': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays the legend below the chart',
        ru: 'Отображать легенду под графиком'
      }
    },
    hide: true
  },
  'chart.showTooltip': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables interactive hover and focus tooltip',
        ru: 'Включает интерактивную подсказку при наведении и фокусе'
      }
    },
    hide: true
  },
  'chart.size': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['sm', 'md', 'lg'],
      description: {
        en: 'Chart height size preset',
        ru: 'Пресет высоты графика'
      }
    },
    hide: true
  },
  'chart.stackedX': wikiChartInclude.stackedX,
  'chart.stackedY': wikiChartInclude.stackedY,
  'chart.tickCountX': wikiChartInclude.tickCountX,
  'chart.tickCountY': wikiChartInclude.tickCountY,
  'chart.tickRounding': wikiChartInclude.tickRounding,
  'chart.type': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['bar', 'boxplot', 'candlestick', 'heatmap', 'line', 'lollipop', 'range', 'reference', 'scatter', 'waterfall'],
      description: {
        en: 'Default series type when rendering raw ChartDataList',
        ru: 'Тип серии по умолчанию при передаче сырого списка точек'
      }
    },
    hide: true
  }
}
