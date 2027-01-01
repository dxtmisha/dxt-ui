// md5:809efc2b2346a7e198fe0542a4407af4 true
import { type ChartGridPropsBasic } from '@dxtmiha/constructor/ChartGrid';
/** Available property values. @keywords props values chart grid line style */
export declare const propsValues: {
    lineStyle: string[];
};
/** Properties for ChartGrid component. @keywords chart grid props properties */
export type ChartGridProps = ChartGridPropsBasic & {
    lineStyle?: 'solid' | 'dashed' | 'dotted';
    showBaseline?: boolean;
};
/** Default property values. @keywords defaults chart grid values */
export declare const defaults: Record<never, never>;