// md5:1e226036c5b5a7ed02ab01b5d31e7e67 true
import type { ConstrBind } from '@dxtmira/functional';

/** Interaction mode of the DatePicker panel. @keywords datepicker mode calendar input */
export type DatePickerMode = 'calendar' | 'input';

/** Single formatted header text segment. @keywords datepicker display segment text */
export type DatePickerDisplaySegment = {
    /** Visible segment text. */
    text: string;
    /** Whether the segment shows placeholder text. */
    isPlaceholder: boolean;
};

/** Structured display data rendered inside the DatePicker header. @keywords datepicker display view header title */
export type DatePickerDisplayView = {
    /** Header title string. */
    title: string;
    /** Single-date value segment when not in range mode. */
    single?: DatePickerDisplaySegment;
    /** Start-date segment when in range mode. */
    start?: DatePickerDisplaySegment;
    /** End-date segment when in range mode. */
    end?: DatePickerDisplaySegment;
    /** Separator between start and end segments. */
    separator?: string;
};

/** Component map for including DatePicker. @keywords datepicker component include */
export type DatePickerComponentInclude = {
    /** DatePicker component configuration. */
    datePicker?: object;
};

/** Events forwarded by DatePickerInclude. @keywords datepicker events emits include select input change confirm cancel mode */
export type DatePickerEmitsInclude = {
    /** Emitted when a date is selected. */
    select: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when draft or committed value updates. */
    input: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when value is committed. */
    change: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when user confirms selection. */
    confirm: [value: CalendarValue];
    /** Emitted when user cancels selection. */
    cancel: [];
    /** Emitted when mode switches between calendar and input. */
    modeChange: [mode: DatePickerMode];
};

/** Exposed API returned by DatePickerInclude. @keywords datepicker expose include instance element */
export interface DatePickerExposeInclude extends DatePickerExpose {
    /** Returns the underlying DatePicker component instance. */
    getDatePickerElement(): ConstrBind<DatePickerExpose> | undefined;
}

/** Shared parent properties forwarded to an embedded DatePicker component, generic over the DatePicker props contract. @keywords datepicker props include attrs */
export type DatePickerPropsInclude<DatePicker extends DatePickerProps = DatePickerProps> = {
    /** Additional attributes forwarded to DatePicker. */
    datePickerAttrs?: ConstrBind<DatePicker>;
};