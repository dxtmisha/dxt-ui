// md5:47eee769f31222c8116407d4ec61b15e true
import type { NumberOrString } from '@dxtmisha/functional';
type InputTimePropsToken = {};
/** Basic properties of the InputTime component. @keywords InputTime props time picker */
export type InputTimePropsBasic = FieldPropsInclude & FieldBasicProps<string> & WindowPropsInclude & TimePickerPropsInclude & TextAmPropsInclude & TextCancelPropsInclude & TextClockPropsInclude & TextEnterTimePropsInclude & TextHourPropsInclude & TextMinutePropsInclude & TextOkPropsInclude & TextPmPropsInclude & TextSecondPropsInclude & TextSelectTimePropsInclude & {
    /** Earliest selectable time; wraps past midnight when later than max. @keywords min time range */
    min?: string;
    /** Latest selectable time. @keywords max time range */
    max?: string;
    /** BCP 47 locale identifier. @keywords locale */
    locale?: string;
    /** Hour format; `auto` derives it from the locale. @keywords hour format */
    hourFormat?: TimePickerHourFormat;
    /** Adds the seconds unit. @keywords seconds */
    showSeconds?: boolean;
    /** Step of selectable minutes. @keywords minute step */
    minuteStep?: NumberOrString;
    /** Closes the popup automatically after confirmation. @keywords close confirm */
    closeOnConfirm?: boolean;
    /** Enables keyboard input mode inside TimePicker. @keywords keyboard input */
    allowInput?: boolean;
    /** Confirms as soon as the last unit is picked on the dial. @keywords auto confirm */
    autoConfirm?: boolean;
    /** Trailing clock icon displayed inside the field. @keywords clock icon */
    iconClock?: IconValue;
};
/** Incoming InputTime properties. @keywords InputTime props */
export type InputTimeProps = InputTimePropsBasic & InputTimePropsToken;
/** Default InputTime property values. @keywords defaults InputTime */
export declare const defaultsInputTime: InputTimeProps;