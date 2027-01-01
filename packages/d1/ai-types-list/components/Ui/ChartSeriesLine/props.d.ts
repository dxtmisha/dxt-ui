// md5:1d6c18f56ce775284be0868290be9a74 true
/** Available option values for ChartSeriesLine properties. @keywords propsValues options values */
export declare const propsValues: {
    areaStyle: string[];
    lineSize: string[];
    lineStyle: string[];
    curve: string[];
    palette: string[];
};
/** Token-based property overrides. @keywords token props overrides */
type PropsToken = {
    areaStyle?: 'none' | 'gradient' | 'soft' | 'tinted' | 'filled';
    lineSize?: 'sm' | 'md' | 'lg' | 'xl';
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    mutedStroke?: boolean;
    curve?: 'smooth' | 'linear' | 'step' | 'stepBefore' | 'stepAfter';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for ChartSeriesLine component. @keywords ChartSeriesLine props properties incoming */
export type ChartSeriesLineProps = ChartSeriesLinePropsBasic & PropsToken;
/** Default property values. @keywords defaults default values */
export declare const defaults: Record<never, never>;