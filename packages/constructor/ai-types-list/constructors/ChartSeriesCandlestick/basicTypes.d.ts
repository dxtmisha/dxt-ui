// md5:8d97bddd5ed4cdb703ca4ffee72d9e70 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Component inclusion contract for ChartSeriesCandlestick. @keywords ChartSeriesCandlestick component include */
export type ChartSeriesCandlestickComponentInclude = {
    /** ChartSeriesCandlestick sub-component. @keywords ChartSeriesCandlestick subcomponent */
    chartSeriesCandlestick?: object;
};
/** Props inclusion contract for forwarding attributes to ChartSeriesCandlestick. @keywords ChartSeriesCandlestick props include attrs */
export type ChartSeriesCandlestickPropsInclude<ChartSeriesCandlestick extends ChartSeriesCandlestickPropsBasic = ChartSeriesCandlestickPropsBasic> = {
    /** Additional attributes passed to ChartSeriesCandlestick. @keywords ChartSeriesCandlestick attrs bind */
    chartSeriesCandlestickAttrs?: ConstrBind<ChartSeriesCandlestick>;
};
export type ChartSeriesCandlestickStatus = 'positive' | 'negative' | 'neutral';
/** Computed SVG geometry for a single OHLC candle. @keywords ChartSeriesCandlestick candle geometry SVG OHLC */
export type ChartSeriesCandlestickItem = {
    /** Unique VNode key. @keywords key VNode */
    key: string;
    /** Trend status derived from open/close comparison. @keywords status trend open close */
    status: ChartSeriesCandlestickStatus;
    /** Wick start X coordinate. @keywords wick X start */
    wickX1: number;
    /** Wick start Y coordinate. @keywords wick Y start */
    wickY1: number;
    /** Wick end X coordinate. @keywords wick X end */
    wickX2: number;
    /** Wick end Y coordinate. @keywords wick Y end */
    wickY2: number;
    /** Candle body X coordinate. @keywords body X */
    bodyX: number;
    /** Candle body Y coordinate. @keywords body Y */
    bodyY: number;
    /** Candle body width. @keywords body width */
    bodyWidth: number;
    /** Candle body height. @keywords body height */
    bodyHeight: number;
    /** Candle body corner radius. @keywords radius corner */
    radius: number;
    /** Whether the candle is focused. @keywords focus active */
    isFocus: boolean;
    /** Optional individual candle palette override. @keywords palette color override */
    palette?: string;
    /** Primary SVG coordinate value for hit-testing. @keywords value axis hit-testing */
    valueByAxis: number;
};