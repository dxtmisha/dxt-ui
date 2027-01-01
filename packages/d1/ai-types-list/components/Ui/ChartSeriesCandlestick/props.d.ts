// md5:ab3e7c2c2d2b6593aa4c210c849a9669 true
export declare const propsValues: {
    candleStyle: string[];
    palette: string[];
};
type PropsToken = {
    candleStyle?: 'filled' | 'hollow';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming props for the candlestick chart series component. @keywords chart candlestick series props candleStyle palette */
export type ChartSeriesCandlestickProps = ChartSeriesCandlestickPropsBasic & PropsToken;
/** Default values for candlestick chart series properties. @keywords chart candlestick defaults props */
export declare const defaults: Record<never, never>;