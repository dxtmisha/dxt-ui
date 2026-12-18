// md5:0c5cf7142542a9a4ddc7278ddd59e291 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ClockPeriodComponents = {};
export type ClockPeriodEmits = ModelEmits<ClockPeriodType> & EventClickEmits;
/** Exposed properties and methods for clock period control. @keywords expose, clock, period */
export interface ClockPeriodExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Get current selected period value. @keywords get, period, value */
    get(): ClockPeriodType | undefined;
    /** Set new period value. @keywords set, period, value */
    set(value?: ClockPeriodType): void;
    /** Set period value by hour. @keywords set, period, hour */
    setByHour(hour?: number): void;
}
export interface ClockPeriodSlots {}
export type ClockPeriodClasses = {
    main: ConstrClass;
    item: string;
    am: string;
    pm: string;
};