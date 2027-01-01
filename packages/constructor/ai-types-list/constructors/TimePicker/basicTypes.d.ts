// md5:17f00045a475af48b9251729fd1c8ec0 true
import type { ConstrBind, GeoHours, NumberOrString } from '@dxtmisha/functional';

/** Panel interaction mode: dial or text input @keywords mode dial input */
export type TimePickerMode = 'dial' | 'input';

/** Time unit being edited @keywords view hour minute second */
export type TimePickerView = 'hour' | 'minute' | 'second';

/** Hour format: locale auto, 12-hour or 24-hour @keywords hour format 12 24 auto */
export type TimePickerHourFormat = 'auto' | GeoHours;

/** Time split into parts, hours on the 24-hour scale @keywords parts hour minute second */
export type TimePickerParts = {
    /** Hour 0–23 */
    hour: number;
    /** Minute 0–59 */
    minute: number;
    /** Second 0–59 */
    second: number;
};

/** Payload for input and change events @keywords event payload input change */
export type TimePickerEvent = Partial<TimePickerParts> & {
    /** Canonical value in HH:mm or HH:mm:ss @keywords value canonical */
    value?: string;
};

/** Properties restricting the selectable time @keywords limits min max step seconds */
export type TimePickerLimitsProps = {
    /** Earliest allowed time @keywords min */
    min?: string;
    /** Latest allowed time @keywords max */
    max?: string;
    /** Step for allowed minutes @keywords minute step */
    minuteStep?: NumberOrString;
    /** Whether seconds are used @keywords seconds show */
    showSeconds?: boolean;
};

/** Component map for including TimePicker @keywords component include map */
export type TimePickerComponentInclude = {
    /** TimePicker component configuration @keywords component config */
    timePicker?: object;
};

/** Events forwarded by TimePickerInclude @keywords emits events */
export type TimePickerEmitsInclude = {
    /** Fired when the draft time changes @keywords input event */
    input: [
        event: TimePickerEvent,
        value: string | undefined
    ];
    /** Fired when the time is committed @keywords change event */
    change: [
        event: TimePickerEvent,
        value: string | undefined
    ];
    /** Fired when the selection is confirmed @keywords confirm event */
    confirm: [
        value: string | undefined
    ];
    /** Fired when the selection is cancelled @keywords cancel event */
    cancel: [
    ];
    /** Fired when mode switches between dial and input @keywords mode change event */
    modeChange: [
        mode: TimePickerMode
    ];
    /** Fired when the edited unit changes @keywords view change event */
    viewChange: [
        view: TimePickerView
    ];
};

/** Exposed API returned by TimePickerInclude @keywords expose api */
export interface TimePickerExposeInclude extends TimePickerExpose {
    /** Returns the underlying TimePicker component instance @keywords element instance get */
    getTimePickerElement(): ConstrBind<TimePickerExpose> | undefined;
}

/** Shared parent props forwarded to an embedded TimePicker @template TimePicker props contract @keywords props include attrs */
export type TimePickerPropsInclude<TimePicker extends TimePickerProps = TimePickerProps> = {
    /** Additional attributes forwarded to TimePicker @keywords attrs props */
    timePickerAttrs?: ConstrBind<TimePicker>;
};