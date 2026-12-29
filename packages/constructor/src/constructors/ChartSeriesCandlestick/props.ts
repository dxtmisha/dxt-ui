import type {
  ChartDataList,
  ChartScalePropsInclude
} from '../../types/chartTypes'

/** ChartSeriesCandlestick design token properties / Свойства дизайн-токенов ChartSeriesCandlestick */
type ChartSeriesCandlestickPropsToken = {
  // :type [!] System label / Системная метка
  candleStyle?: 'filled' | 'hollow'
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesCandlestick component / Базовые свойства компонента ChartSeriesCandlestick */
export type ChartSeriesCandlestickPropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Series display label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** OHLC data points with `open`, `high`, `low`, `close` / Точки OHLC с полями `open`, `high`, `low`, `close` */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Palette override for bullish candles (`close > open`) / Палитра для растущих свечей (`close > open`) */
  palettePositive?: string
  /** Palette override for bearish candles (`close < open`) / Палитра для падающих свечей (`close < open`) */
  paletteNegative?: string
  /** Explicit focused candle index / Явный индекс сфокусированной свечи */
  focusIndex?: number
  /** Maximum candle body thickness in CSS pixels / Максимальная ширина тела свечи в пикселях CSS */
  maxSize?: number
  /** Wick stroke thickness in CSS pixels / Толщина фитиля в пикселях CSS */
  wickWidth?: number
  /** Candle body corner radius in CSS pixels / Радиус скругления углов тела свечи в пикселях CSS */
  borderRadius?: number
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesCandlestickProps = ChartSeriesCandlestickPropsBasic & ChartSeriesCandlestickPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesCandlestick = {
  maxSize: 18,
  wickWidth: 1.5,
  borderRadius: 2,
  ...{
    // :default [!] System label / Системная метка
    candleStyle: 'filled'
    // :default [!] System label / Системная метка
  }
}
