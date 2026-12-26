// md5:3699146e26184e5d20100e6714eac6bf true
type ChartGridPropsToken = {
    dasharray?: boolean;
    directionLineLower?: boolean;
};
export type ChartGridPropsBasic = Omit<ChartScalePropsInclude, 'direction'> & {
    /** Visibility selector for X and Y grid lines @keywords directionLine grid visibility axis */
    directionLine?: ChartVisibilityAxis;
};
export type ChartGridProps = ChartGridPropsBasic & ChartGridPropsToken;
/** Default values for ChartGrid properties @keywords ChartGrid defaults tokens */
export declare const defaultsChartGrid: {
    dasharray: undefined;
    directionLineLower: undefined;
    isSumX: undefined;
    isSumY: undefined;
};