// md5:ab803e3ec804a6cd7ad8d63df30f2c43 true
import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional';
type InputDatePropsToken = {
    range?: boolean;
};
/** Configuration for the InputDate component, including range selection, date constraints, locale, formatting, and input behavior. @keywords InputDate date picker range calendar */
export type InputDatePropsBasic = FieldPropsInclude & FieldBasicProps<CalendarValue> & WindowPropsInclude & DatePickerPropsInclude & TextCalendarPropsInclude & TextCancelPropsInclude & {
    /** Enables date range selection mode. @keywords range date selection */
    range?: boolean;
    /** Minimum selectable date. @keywords min date limit */
    min?: NumberOrString;
    /** Maximum selectable date. @keywords max date limit */
    max?: NumberOrString;
    /** BCP 47 locale identifier. @keywords locale language */
    locale?: string;
    /** Explicit current date override for deterministic SSR. @keywords today current date SSR */
    today?: NumberOrStringOrDate;
    /** Explicitly disabled dates as a list or predicate. @keywords disabled dates predicate */
    disabledDates?: CalendarDisabledDates;
    /** Separator text displayed between start and end dates. @keywords range separator */
    rangeSeparator?: string;
    /** Closes the popup window automatically after confirmation. @keywords close confirm popup */
    closeOnConfirm?: boolean;
    /** Enables switching to manual text input inside DatePicker. @keywords allow input manual text */
    allowInput?: boolean;
    /** Automatically confirms selection when completed. @keywords auto confirm selection */
    autoConfirm?: boolean;
    /** Trailing calendar icon displayed inside the field. @keywords calendar icon */
    iconCalendar?: IconValue;
};
export type InputDateProps = InputDatePropsBasic & InputDatePropsToken;
/** Default property values for InputDate. @keywords InputDate defaults */
export declare const defaultsInputDate: InputDateProps;
export {};