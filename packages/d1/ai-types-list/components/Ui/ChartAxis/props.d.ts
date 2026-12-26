// md5:d796116b9d7662ab3dc238b6e4d1029f true
import { type ChartAxisPropsBasic } from '@dxtmisha/constructor/ChartAxis';
export declare const propsValues: {
    axis: string[];
};
type PropsToken = {
    axis?: 'x' | 'y';
};
/** Incoming chart axis properties. @keywords chart axis props properties x y */
export type ChartAxisProps = ChartAxisPropsBasic & PropsToken;
/** Default values for chart axis properties. @keywords chart axis defaults */
export declare const defaults: Record<never, never>;