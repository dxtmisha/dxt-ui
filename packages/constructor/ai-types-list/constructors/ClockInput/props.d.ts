// md5:be29c916d454d81f68b4cdf6808a2a75 true
type ClockInputPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    mode?: 'input' | 'button';
};
/** Basic properties of the ClockInput component. @keywords clock input props time value label min max locale hourFormat showSeconds minuteStep period showPeriod view */
export type ClockInputPropsBasic = ModelProps<ClockInputValue> & EnabledProps & ClockPeriodPropsInclude & TextEnterTimePropsInclude & TextHourPropsInclude & TextMinutePropsInclude & TextSecondPropsInclude & TextSelectTimePropsInclude & {
    /** Time in HH:mm or HH:mm:ss, or separate units. @keywords value time format */
    value?: ClockInputValue;
    /** Accessible name of the group. @keywords label aria name */
    label?: string;
    /** Earliest allowed time; if later than max, the range passes midnight. @keywords min time limit */
    min?: string;
    /** Latest allowed time. @keywords max time limit */
    max?: string;
    /** BCP 47 locale identifier. @keywords locale language */
    locale?: string;
    /** Hour format; `auto` derives it from the locale. @keywords hourFormat hour 12 24 auto */
    hourFormat?: TimePickerHourFormat;
    /** Adds the seconds unit. @keywords showSeconds seconds */
    showSeconds?: boolean;
    /** Step of allowed minutes. @keywords minuteStep minute step interval */
    minuteStep?: NumberOrString;
    /** AM or PM for the 12-hour format while the hour is empty. @keywords period am pm */
    period?: ClockPeriodType;
    /** Shows the AM/PM switch for the 12-hour format. @keywords showPeriod am pm switch */
    showPeriod?: boolean;
    /** Edited time unit. @keywords view unit hour minute second */
    view?: TimePickerView;
};
/** Incoming properties of the ClockInput component. @keywords clock input props */
export type ClockInputProps = ClockInputPropsBasic & ClockInputPropsToken;
/** Default values for the ClockInput properties. @keywords clock input defaults */
export declare const defaultsClockInput: ClockInputProps;