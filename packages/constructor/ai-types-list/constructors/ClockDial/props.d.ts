// md5:b596ed9e998d880c27fc14f07b8a7298 true
type ClockDialPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    type?: '12' | '24' | 'minute' | 'second';
};
/** Base properties for ClockDial component. @keywords clock dial time picker value hour minute second */
export type ClockDialPropsBasic = ModelProps<number> & EnabledProps & FieldStepProps & {
    /** Current value. */
    value?: number;
    /** Values excluded from selection, as a list or predicate. */
    disabledValues?: ClockDialDisabledValues;
    /** Current hour value. */
    hour?: number;
    /** Current minute value. */
    minute?: number;
    /** Current second value. */
    second?: number;
    /** Clock display mode with selection disabled. */
    clock?: boolean;
    /** Display time text in clock mode. */
    showTime?: boolean;
};
/** Incoming properties for ClockDial. */
export type ClockDialProps = ClockDialPropsBasic & ClockDialPropsToken;
/** Default values for ClockDial properties. */
export declare const defaultsClockDial: ClockDialProps;