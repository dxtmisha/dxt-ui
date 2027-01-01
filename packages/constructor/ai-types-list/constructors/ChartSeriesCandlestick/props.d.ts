// md5:899cdc61eb37770b3a22315c76bf9012 true
type ChartSeriesCandlestickPropsToken = {
    candleStyle?: 'filled' | 'hollow';
};
/** Basic props for candlestick chart series. @keywords chart candlestick series props */
export type ChartSeriesCandlestickPropsBasic = ChartScalePropsInclude & {
    /** Unique series identifier. @keywords series name id */
    name?: string;
    /** Series label for legend and tooltip. @keywords series label legend tooltip */
    label?: string;
    /** OHLC data points with open, high, low, close. @keywords ohlc data candlestick */
    data?: ChartDataList;
    /** Design-system palette name. @keywords palette chart */
    palette?: string;
    /** Palette for bullish candles (close > open). @keywords palette positive bullish */
    palettePositive?: string;
    /** Palette for bearish candles (close < open). @keywords palette negative bearish */
    paletteNegative?: string;
    /** Explicit focused candle index. @keywords focus index candle */
    focusIndex?: number;
    /** Maximum candle body thickness in CSS pixels. @keywords max size body thickness */
    maxSize?: number;
    /** Wick stroke thickness in CSS pixels. @keywords wick width stroke */
    wickWidth?: number;
    /** Candle body corner radius in CSS pixels. @keywords border radius corner */
    borderRadius?: number;
};
export type ChartSeriesCandlestickProps = ChartSeriesCandlestickPropsBasic & ChartSeriesCandlestickPropsToken;
/** Default property values for candlestick chart series. @keywords chart candlestick defaults */
export declare const defaultsChartSeriesCandlestick: {
    candleStyle: string;
    maxSize: number;
    wickWidth: number;
    borderRadius: number;
};