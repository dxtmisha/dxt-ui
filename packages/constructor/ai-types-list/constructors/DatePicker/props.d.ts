// md5:8019dd1e44dd7bad12991c1cf8cc1ff1 true
import type { ConstrBind, NumberOrStringOrDate } from '@dxtmisha/functional';
type DatePickerPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    range?: boolean;
    inputMode?: boolean;
};
/** Base DatePicker component properties. @keywords datepicker date picker props calendar range input */
export type DatePickerPropsBasic = ModelProps<CalendarValue> & EnabledProps & ActionsPropsInclude & BarsPropsInclude & CalendarMultiplePropsInclude & CalendarSelectPropsInclude & MotionAxisPropsInclude & SkeletonPropsInclude & TextCalendarPropsInclude & TextCancelPropsInclude & TextEditPropsInclude & TextEndDatePropsInclude & TextEnterDatePropsInclude & TextOkPropsInclude & TextSavePropsInclude & TextSelectDatePropsInclude & TextSelectRangePropsInclude & TextStartDatePropsInclude & {
    /** Selected date or date range value. */
    value?: CalendarValue;
    /** Custom header title label. */
    label?: string;
    /** Enables date range selection mode. */
    range?: boolean;
    /** Minimum selectable date. */
    min?: NumberOrStringOrDate;
    /** Maximum selectable date. */
    max?: NumberOrStringOrDate;
    /** BCP 47 locale identifier. */
    locale?: string;
    /** Explicit current date override for deterministic SSR. */
    today?: NumberOrStringOrDate;
    /** Disabled dates as list or predicate. */
    disabledDates?: CalendarDisabledDates;
    /** Enables manual text input mode. */
    allowInput?: boolean;
    /** Confirms selection automatically when complete. */
    autoConfirm?: boolean;
    /** Shows the summary header. */
    showHeader?: boolean;
    /** Shows footer action buttons. */
    showActions?: boolean;
    /** Separator between start and end dates. */
    rangeSeparator?: string;
    /** Icon for toggling manual input mode. */
    iconEdit?: IconValue;
    /** Icon for toggling back to calendar mode. */
    iconCalendar?: IconValue;
    /** Attributes for the single manual date input. */
    inputAttrs?: ConstrBind<InputPropsBasic>;
    /** Attributes for the range start date input. */
    startInputAttrs?: ConstrBind<InputPropsBasic>;
    /** Attributes for the range end date input. */
    endInputAttrs?: ConstrBind<InputPropsBasic>;
    /** Attributes for the header mode toggle button. */
    buttonAttrs?: ConstrBind<ButtonPropsBasic>;
};
export type DatePickerProps = DatePickerPropsBasic & DatePickerPropsToken;
/** Default DatePicker property values. @keywords datepicker date picker defaults props */
export declare const defaultsDatePicker: DatePickerProps;