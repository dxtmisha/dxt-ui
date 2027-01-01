// md5:d3d2dba417255ff41d6fb0d13e209886 true
/** ClockInput value: time string or separate time units @keywords clockInput value time string parts */
export type ClockInputValue = string | Partial<TimePickerParts>;
/** Payload of the input event @keywords clockInput event input payload */
export type ClockInputEventData = Partial<TimePickerParts> & {
    /** Formatted time value in HH:mm or HH:mm:ss when an hour is chosen */
    value?: string;
};
/** Single time unit of ClockInput @keywords clockInput segment unit view label */
export type ClockInputSegment = {
    /** Time unit kind */
    view: TimePickerView;
    /** Accessible unit name */
    label: string;
    /** Visible text */
    text: string;
    /** Numeric value on the visible scale */
    value?: number;
    /** Minimum value of the unit */
    min: number;
    /** Maximum value of the unit */
    max: number;
    /** Whether the unit is currently being edited */
    isSelected: boolean;
};
/** Component map for including ClockInput @keywords clockInput component include map */
export type ClockInputComponentInclude = {
    /** ClockInput component configuration */
    clockInput?: object;
};
/** Own events of ClockInput @keywords clockInput events emits input update:view validity enter */
export type ClockInputEmitsInclude = {
    /** Emitted when the user changes a unit */
    'input': [event: ClockInputEventData, value: string | undefined];
    /** Emitted when the edited unit changes */
    'update:view': [view: TimePickerView];
    /** Emitted when the typed text becomes valid or invalid */
    'validity': [isValid: boolean];
    /** Emitted when Enter is pressed in a field */
    'enter': [];
};
/** Shared parent properties forwarded to an embedded ClockInput component @keywords clockInput props include attrs forward */
export type ClockInputPropsInclude<ClockInput extends ClockInputProps = ClockInputProps> = {
    /** Additional attributes forwarded to ClockInput */
    clockInputAttrs?: ConstrBind<ClockInput>;
};