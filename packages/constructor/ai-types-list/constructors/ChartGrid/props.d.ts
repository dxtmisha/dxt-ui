// md5:d3b9feb36feb91f6b96e9a56a51d7207 true
type ChartGridPropsToken = {
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    showBaseline?: boolean;
};
/** Basic properties of the ChartGrid component. @keywords chart grid basic props */
export type ChartGridPropsBasic = Omit<ChartScalePropsInclude, 'direction'> & {
    /** Visibility selector for X and Y grid lines. @keywords chart grid visibility axis */
    gridVisibility?: ChartVisibilityAxis;
};
/** Incoming properties for ChartGrid. @keywords chart grid props */
export type ChartGridProps = ChartGridPropsBasic & ChartGridPropsToken;
/** Default values for ChartGrid properties. @keywords chart grid defaults */
export declare const defaultsChartGrid: {
    showBaseline: undefined;
    stackedX: undefined;
    stackedY: undefined;
};