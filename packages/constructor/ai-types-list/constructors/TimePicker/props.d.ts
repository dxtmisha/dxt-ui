// md5:d9cd0ffecd13623dd14c3629c83f70ed true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';
/** Base props for the TimePicker component, including shared model, enabled, actions, bars, clock, text, and icon props. @keywords timePicker props value min max locale hourFormat showSeconds minuteStep allowInput autoConfirm */
export type TimePickerPropsBasic = ModelProps<string> & EnabledProps & ActionsPropsInclude & BarsPropsInclude & ClockDialPropsInclude & ClockInputPropsInclude & ClockPeriodPropsInclude & TextAmPropsInclude & TextCancelPropsInclude & TextClockPropsInclude & TextEnterTimePropsInclude & TextHourPropsInclude & TextMinutePropsInclude & TextOkPropsInclude & TextPmPropsInclude & TextSecondPropsInclude & TextSelectTimePropsInclude & {
    /** Selected time in `HH:mm` or `HH:mm:ss`. @keywords time value */
    value?: string;
    /** Custom header title. @keywords label title header */
    label?: string;
    /** Earliest selectable time; if later than max, the range passes midnight. @keywords min time range */
    min?: string;
    /** Latest selectable time. @keywords max time range */
    max?: string;
    /** BCP 47 locale identifier. @keywords locale language */
    locale?: string;
    /** Hour format; `auto` resolves from the locale. @keywords hourFormat hour format locale */
    hourFormat?: TimePickerHourFormat;
    /** Show the seconds unit. @keywords showSeconds seconds */
    showSeconds?: boolean;
    /** Step of selectable minutes. @keywords minuteStep minutes step */
    minuteStep?: NumberOrString;
    /** Allow switching to keyboard input mode. @keywords allowInput input keyboard */
    allowInput?: boolean;
    /** Auto-confirm after the last dial unit is picked. @keywords autoConfirm confirm dial */
    autoConfirm?: boolean;
    /** Show the header. @keywords showHeader header */
    showHeader?: boolean;
    /** Show footer action buttons. @keywords showActions actions footer */
    showActions?: boolean;
    /** Icon for switching to input mode. @keywords iconEdit icon input edit */
    iconEdit?: IconValue;
    /** Icon for returning to the dial. @keywords iconClock icon clock dial */
    iconClock?: IconValue;
    /** Attributes forwarded to the header mode toggle button. @keywords buttonAttrs header toggle button */
    buttonAttrs?: ConstrBind<ButtonPropsBasic>;
};
/** TimePicker props including design token settings such as disabled, readonly, inputMode, and orientation. @keywords timePicker props token disabled readonly orientation */
export type TimePickerProps = TimePickerPropsBasic & {
    disabled?: boolean;
    readonly?: boolean;
    inputMode?: boolean;
    orientation?: 'vertical' | 'horizontal';
};
/** Default values for TimePicker props. @keywords timePicker defaults */
export declare const defaultsTimePicker: TimePickerProps;