// md5:1095746281c591824b548148b918cc91 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components wired into DatePicker. @keywords datePicker components include */
export type DatePickerComponents = ActionsComponentInclude & BarsComponentInclude & ButtonComponentInclude & CalendarMultipleComponentInclude & CalendarSelectComponentInclude & InputComponentInclude & MotionAxisComponentInclude;
/** DatePicker event contract. @keywords datePicker emits select input change confirm cancel modeChange */
export type DatePickerEmits = ModelEmits<CalendarValue> & ActionsEmitsInclude & BarsEmitsInclude & {
    /** Emitted on date select. @keywords select */
    select: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when draft or committed value updates. @keywords input */
    input: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when selection is committed. @keywords change */
    change: [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when user confirms selection. @keywords confirm */
    confirm: [value: CalendarValue];
    /** Emitted when user cancels selection. @keywords cancel */
    cancel: [];
    /** Emitted when mode switches between calendar and input. @keywords modeChange */
    modeChange: [mode: DatePickerMode];
};
/** Exposed DatePicker API (value, draft, mode). @keywords datePicker expose value draft mode */
export interface DatePickerExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns committed selected value. @keywords getValue */
    getValue(): CalendarValue;
    /** Returns current draft value. @keywords getDraftValue */
    getDraftValue(): CalendarValue;
    /** Sets both draft and committed value. @keywords setValue */
    setValue(value?: CalendarValue): void;
    /** Clears draft selection. @keywords clear */
    clear(): void;
    /** Commits draft value and emits confirm. @keywords confirm */
    confirm(): void;
    /** Reverts draft to committed value and emits cancel. @keywords cancel */
    cancel(): void;
    /** Sets interaction mode explicitly. @keywords setMode */
    setMode(mode: DatePickerMode): void;
    /** Toggles between calendar and input modes. @keywords toggleMode */
    toggleMode(): void;
}
/** DatePicker slot contract. @keywords datePicker slots header footer weekday day dayExtra */
export interface DatePickerSlots {
    /** Custom summary header slot. @keywords header */
    header?(props: DatePickerDisplayView): any;
    /** Custom footer slot replacing default action buttons. @keywords footer */
    footer?(props: {
        confirm: () => void;
        cancel: () => void;
        isValid: boolean;
    }): any;
    /** Custom weekday header cell slot. @keywords weekday */
    weekday?(props: CalendarWeekdaySlot): any;
    /** Custom day cell content slot. @keywords day */
    day?(props: CalendarDaySlot): any;
    /** Extra content slot inside each day cell. @keywords dayExtra */
    dayExtra?(props: CalendarDaySlot): any;
}
/** DatePicker CSS class map. @keywords datePicker classes */
export type DatePickerClasses = {
    main: ConstrClass;
    bars: string;
    header: string;
    headerInfo: string;
    headerTitle: string;
    headerValue: string;
    headerPlaceholder: string;
    headerSeparator: string;
    headerAction: string;
    body: string;
    calendar: string;
    inputs: string;
    input: string;
    actions: string;
};