// md5:831a1540aacb192721b6c2ddb889e0eb true
/** Single rendered SVG grid line definition @keywords chart grid svg line vnode */
export type ChartGridRenderedLine = {
    /** Stable VNode key @keywords key vnode */
    key: string;
    x1: `${number}%`;
    x2: `${number}%`;
    y1: `${number}%`;
    y2: `${number}%`;
};
/** Component registry inclusion contract for ChartGrid @keywords chart grid component include registry */
export type ChartGridComponentInclude = {
    chartGrid?: object;
};
/** Properties inclusion contract for ChartGrid @keywords chart grid props include attrs */
export type ChartGridPropsInclude<ChartGrid extends ChartGridPropsBasic = ChartGridPropsBasic> = {
    chartGridAttrs?: ConstrBind<ChartGrid>;
};