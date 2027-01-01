// md5:0ef887849356c671883dc71303c39eca true
export declare const propsValues: {
  areaStyle: string[];
  lineStyle: string[];
  palette: string[];
};
type PropsToken = {
  areaStyle?: 'tinted' | 'soft' | 'gradient' | 'filled';
  lineStyle?: 'solid' | 'dashed' | 'dotted';
  showBoundaries?: boolean;
  palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming properties for chart series range. @keywords chart series range props areaStyle lineStyle palette showBoundaries */
export type ChartSeriesRangeProps = ChartSeriesRangePropsBasic & PropsToken;
/** Default property values. @keywords defaults chart series range */
export declare const defaults: Record<never, never>;
export {};