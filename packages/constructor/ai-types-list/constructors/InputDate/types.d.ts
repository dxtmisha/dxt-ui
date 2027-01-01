// md5:daa347deeefc07e026db33b1ab81ac2c true
import type { ConstrClass } from '@dxtmisha/functional';
export type InputDateComponents = DatePickerComponentInclude & FieldComponentInclude & WindowComponentInclude;
export type InputDateEmits = FieldBasicEmits<CalendarValue> & WindowEmitsInclude & {
    /** Date selection confirmed. @keywords confirm date selection */
    confirm: [value: CalendarValue];
    /** Date selection cancelled. @keywords cancel date selection */
    cancel: [];
};
export interface InputDateExpose extends FieldBasicExpose<CalendarValue>, WindowExposeInclude {
    /** Focus the date input. @keywords focus input date */
    toFocus(): void;
}
export type InputDateSlots = FieldSlotsInclude & Pick<DatePickerSlots, 'header' | 'footer' | 'weekday' | 'day' | 'dayExtra'>;
export type InputDateClasses = {
    main: ConstrClass;
    input: string;
    picker: string;
};