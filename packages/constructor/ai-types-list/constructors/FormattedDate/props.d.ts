// md5:90f3919bff9516f6048c2354f3a0cbe5 true
import type { GeoDate, NumberOrStringOrDate } from '@dxtmisha/functional-basic';

type FormattedDatePropsToken = {};

/** Basic properties for FormattedDate component. @keywords formatted date props date time format */
export type FormattedDatePropsBasic = SkeletonPropsInclude & {
    /** Date to format: Date, timestamp, or string. */
    value?: NumberOrStringOrDate;
    /** Parts of the date to display. */
    type?: GeoDate;
    /** Month style or full Intl formatting options. */
    format?: FormattedDateOptions;
    /** Use 24-hour clock. */
    hour24?: boolean;
    /** Show relative time, e.g. "2 days ago". */
    relative?: boolean;
    /** Days within which time is relative; outside this range shows the date. */
    relativeLimit?: number;
    /** Whether to format the value. */
    formatting?: boolean;
    /** Language for formatting. */
    language?: string;
    /** Text shown when the value is not a date. */
    valueInvalid?: string;
};

export type FormattedDateProps = FormattedDatePropsBasic & FormattedDatePropsToken;

/** Default values for FormattedDate properties. @keywords formatted date defaults */
export declare const defaultsFormattedDate: {
    type: "date";
    formatting: boolean;
    valueInvalid: string;
};

export {};