import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * Descriptions of properties for the ChartSeriesCandlestick component
 *
 * Описания свойств для компонента ChartSeriesCandlestick
 */
export const wikiChartSeriesCandlestick: StorybookArgsToList = {
  'chartSeriesCandlestick.borderRadius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Candle body corner radius in CSS pixels',
        ru: 'Радиус скругления углов тела свечи в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesCandlestick.candleStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['filled', 'hollow'],
      description: {
        en: 'Visual fill style for rising candles (filled or hollow)',
        ru: 'Визуальный стиль растущих свечей (заполненные или полые)'
      }
    },
    hide: true
  },
  'chartSeriesCandlestick.data': wikiChartInclude.data,
  'chartSeriesCandlestick.direction': wikiChartInclude.direction,
  'chartSeriesCandlestick.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesCandlestick.gridLines': wikiChartInclude.gridLines,
  'chartSeriesCandlestick.maxSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Maximum candle body width in CSS pixels',
        ru: 'Максимальная ширина тела свечи в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesCandlestick.maxX': wikiChartInclude.maxX,
  'chartSeriesCandlestick.maxY': wikiChartInclude.maxY,
  'chartSeriesCandlestick.minX': wikiChartInclude.minX,
  'chartSeriesCandlestick.minY': wikiChartInclude.minY,
  'chartSeriesCandlestick.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesCandlestick.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesCandlestick.paddingX': wikiChartInclude.paddingX,
  'chartSeriesCandlestick.paddingY': wikiChartInclude.paddingY,
  'chartSeriesCandlestick.paletteNegative': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Optional palette override for bearish candles (close < open)',
        ru: 'Переопределение палитры для падающих свечей (close < open)'
      }
    },
    hide: true
  },
  'chartSeriesCandlestick.palettePositive': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Optional palette override for bullish candles (close > open)',
        ru: 'Переопределение палитры для растущих свечей (close > open)'
      }
    },
    hide: true
  },
  'chartSeriesCandlestick.resolution': wikiChartInclude.resolution,
  'chartSeriesCandlestick.stackedX': wikiChartInclude.stackedX,
  'chartSeriesCandlestick.stackedY': wikiChartInclude.stackedY,
  'chartSeriesCandlestick.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesCandlestick.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesCandlestick.tickRounding': wikiChartInclude.tickRounding,
  'chartSeriesCandlestick.wickWidth': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Wick stroke thickness in CSS pixels',
        ru: 'Толщина фитиля свечи в пикселях CSS'
      }
    },
    hide: true
  }
}
