// md5:2a6d28c8022da7de559b6e6894ae4f88 true
/** ChartBulletSimple design token properties */
type ChartBulletSimplePropsToken = {
    size?: 'sm' | 'md' | 'lg';
    adaptive?: 'full' | 'compactAlways';
    container?: boolean;
};
/** Basic properties of ChartBulletSimple component. @keywords ChartBulletSimple bullet-chart basic-props */
export type ChartBulletSimplePropsBasic = ClientOnlyPropsInclude & SkeletonPropsInclude & TextChartPropsInclude & TextNoDataPropsInclude & {
    /** KPI bullet rows comparing actual values against targets */
    data?: ChartBulletSimpleList;
    /** Display vertical target marker and target value text */
    showTarget?: boolean;
    /** Display percentage of target (or scale max) */
    showPercent?: boolean;
    /** Accessible figure label */
    ariaLabel?: string;
};
/** Incoming properties for ChartBulletSimple component. @keywords ChartBulletSimple props incoming */
export type ChartBulletSimpleProps = ChartBulletSimplePropsBasic & ChartBulletSimplePropsToken;
/** Default property values for ChartBulletSimple. @keywords ChartBulletSimple defaults default-values */
export declare const defaultsChartBulletSimple: {
    size: string;
    adaptive: string;
    showTarget: boolean;
    showPercent: boolean;
};
export {};