// md5:075226cdf50ec28c025cdb9dd78defbe true
type ChartAxisPropsToken = {
  axis?: 'x' | 'y';
};
export type ChartAxisPropsBasic = ChartScalePropsInclude & {
  /** Explicit precomputed tick items overriding context ticks. @keywords items ticks axis override */
  items?: readonly ChartAxisInputItem[];
};
export type ChartAxisProps = ChartAxisPropsBasic & ChartAxisPropsToken;
/** Default ChartAxis property values. @keywords defaults chart axis */
export declare const defaultsChartAxis: {
  axis: string;
  isSumX: undefined;
  isSumY: undefined;
};