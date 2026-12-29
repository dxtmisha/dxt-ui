import type { ConstrBind } from '@dxtmisha/functional'
import type { ChartSeriesCandlestickPropsBasic } from './props'

/**
 * Component inclusion contract for ChartSeriesCandlestick.
 *
 * Контракт подключения компонента ChartSeriesCandlestick.
 */
export type ChartSeriesCandlestickComponentInclude = {
  /** ChartSeriesCandlestick sub-component / Подкомпонент ChartSeriesCandlestick */
  chartSeriesCandlestick?: object
}

/**
 * Props inclusion contract for forwarding attributes to ChartSeriesCandlestick.
 *
 * Контракт свойств для проброса атрибутов в ChartSeriesCandlestick.
 */
export type ChartSeriesCandlestickPropsInclude<
  ChartSeriesCandlestick extends ChartSeriesCandlestickPropsBasic = ChartSeriesCandlestickPropsBasic
> = {
  /** Additional attributes passed to ChartSeriesCandlestick / Дополнительные атрибуты для ChartSeriesCandlestick */
  chartSeriesCandlestickAttrs?: ConstrBind<ChartSeriesCandlestick>
}

/** Directional trend status for a single candlestick / Статус направления отдельной японской свечи */
export type ChartSeriesCandlestickStatus = 'positive' | 'negative' | 'neutral'

/** Computed SVG geometry for a single OHLC candle / Вычисленная SVG-геометрия одной OHLC-свечи */
export type ChartSeriesCandlestickItem = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Trend status derived from open/close comparison / Статус тренда по open/close */
  status: ChartSeriesCandlestickStatus
  /** Wick start X / Начало фитиля X */
  wickX1: number
  /** Wick start Y / Начало фитиля Y */
  wickY1: number
  /** Wick end X / Конец фитиля X */
  wickX2: number
  /** Wick end Y / Конец фитиля Y */
  wickY2: number
  /** Candle body rectangle X / Координата X тела свечи */
  bodyX: number
  /** Candle body rectangle Y / Координата Y тела свечи */
  bodyY: number
  /** Candle body rectangle width / Ширина тела свечи */
  bodyWidth: number
  /** Candle body rectangle height / Высота тела свечи */
  bodyHeight: number
  /** Candle body corner radius / Радиус скругления тела свечи */
  radius: number
  /** Whether the candle is focused / Находится ли свеча в фокусе */
  isFocus: boolean
  /** Optional individual candle palette override / Необязательная индивидуальная палитра свечи */
  palette?: string
  /** Primary SVG coordinate value for hit-testing / Координата по основной оси для hit-testing */
  valueByAxis: number
}
