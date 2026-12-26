// md5:3e4182092411b11e08625f8adba819fe true
export declare const propsValues: {
    variant: string[];
    lineSize: string[];
    palette: string[];
};
type PropsToken = {
    variant?: 'explicit' | 'mute' | 'ghost' | 'onsubtle' | 'solid';
    lineSize?: 'sm' | 'md' | 'lg' | 'xl';
    dasharray?: boolean;
    lineGhost?: boolean;
    direct?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming chart series line properties: base props merged with token options (variant, lineSize, dasharray, lineGhost, direct, palette). @keywords ChartSeriesLine props token variant lineSize palette */
export type ChartSeriesLineProps = ChartSeriesLinePropsBasic & PropsToken;
/** Default property values for the chart series line component. @keywords ChartSeriesLine defaults */
export declare const defaults: Record<never, never>;
export {};