// md5:8efa641821eb0353b035dfe734012dcf true
import type { ConstrBind } from '@dxtmisha/functional';
export declare enum ClockPeriodType {
    am = "am",
    pm = "pm"
}
export type ClockPeriodComponentInclude = {
    clockPeriod?: object;
};
/** Props for embedding ClockPeriod attributes into another component. @keywords clock, period, props */
export type ClockPeriodPropsInclude<ClockPeriod extends ClockPeriodPropsBasic = ClockPeriodPropsBasic> = {
    disabled?: boolean;
    clockPeriodAttrs?: ConstrBind<ClockPeriod>;
};