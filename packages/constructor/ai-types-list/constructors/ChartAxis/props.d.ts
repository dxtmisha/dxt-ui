// md5:dbf1b51134babae469224fad5274e174 true
type ChartAxisPropsToken = {
    axis?: 'x' | 'y';
};
/** Basic ChartAxis component properties. @keywords ChartAxis props basic tick items */
export type ChartAxisPropsBasic = ChartScalePropsInclude & {
    /** Precomputed tick items overriding context ticks. @keywords ChartAxis items ticks axis */
    items?: readonly ChartAxisInputItem[];
};
export type ChartAxisProps = ChartAxisPropsBasic & ChartAxisPropsToken;
/** Default property values for ChartAxis. @keywords ChartAxis defaults axis stacked */
export declare const defaultsChartAxis: {
    axis: string;
    stackedX: undefined;
    stackedY: undefined;
};