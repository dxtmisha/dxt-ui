import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChartSeriesLine object contains descriptions of properties for the ChartSeriesLine component
 *
 * Объект wikiChartSeriesLine содержит описание свойств для компонента ChartSeriesLine
 */
export const wikiChartSeriesLine: StorybookArgsToList = {
  'chartSeriesLine.areaStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['none', 'gradient', 'soft', 'tinted', 'filled'],
      description: {
        en: 'Area fill style rendered beneath the line',
        ru: 'Стиль заливки области под линией'
      }
    },
    hide: true
  },
  'chartSeriesLine.connectNulls': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Bridges null gaps with a continuous line instead of splitting the path',
        ru: 'Соединяет пропуски (null) непрерывной линией вместо разрыва пути'
      }
    },
    hide: true
  },
  'chartSeriesLine.curve': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['smooth', 'linear', 'step', 'stepBefore', 'stepAfter'],
      description: {
        en: 'Curve interpolation mode for the line series',
        ru: 'Режим интерполяции кривой для линейной серии'
      }
    },
    hide: true
  },
  'chartSeriesLine.data': wikiChartInclude.data,
  'chartSeriesLine.direction': wikiChartInclude.direction,
  'chartSeriesLine.emptyHeight': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Baseline offset for the empty line state',
        ru: 'Смещение базовой линии для пустого состояния'
      }
    },
    hide: true
  },
  'chartSeriesLine.emptyInset': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Side inset for the empty line state',
        ru: 'Боковой отступ для пустого состояния'
      }
    },
    hide: true
  },
  'chartSeriesLine.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesLine.gridLines': wikiChartInclude.gridLines,
  'chartSeriesLine.labelVisibility': wikiChartInclude.labelVisibility,
  'chartSeriesLine.lineSize': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['sm', 'md', 'lg', 'xl'],
      description: {
        en: 'Stroke width preset for the line series',
        ru: 'Пресет толщины линии для линейной серии'
      }
    },
    hide: true
  },
  'chartSeriesLine.lineStyle': wikiChartInclude.lineStyle,
  'chartSeriesLine.maxX': wikiChartInclude.maxX,
  'chartSeriesLine.maxY': wikiChartInclude.maxY,
  'chartSeriesLine.minX': wikiChartInclude.minX,
  'chartSeriesLine.minY': wikiChartInclude.minY,
  'chartSeriesLine.mutedStroke': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies a muted stroke appearance to the line series',
        ru: 'Применяет приглушённое начертание линии серии'
      }
    },
    hide: true
  },
  'chartSeriesLine.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesLine.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesLine.paddingX': wikiChartInclude.paddingX,
  'chartSeriesLine.paddingY': wikiChartInclude.paddingY,
  'chartSeriesLine.paletteGradient': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Start and end palette names for gradient line stroke',
        ru: 'Названия начальной и конечной палитр для градиентной линии'
      }
    },
    hide: true
  },
  'chartSeriesLine.pointVisibility': wikiChartInclude.pointVisibility,
  'chartSeriesLine.resolution': wikiChartInclude.resolution,
  'chartSeriesLine.showLine': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders the SVG line stroke path',
        ru: 'Отображает SVG-линию графика'
      }
    },
    hide: true
  },
  'chartSeriesLine.stackedX': wikiChartInclude.stackedX,
  'chartSeriesLine.stackedY': wikiChartInclude.stackedY,
  'chartSeriesLine.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesLine.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesLine.tickRounding': wikiChartInclude.tickRounding
}
