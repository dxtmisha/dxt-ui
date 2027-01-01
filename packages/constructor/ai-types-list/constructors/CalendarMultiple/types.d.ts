// md5:9f9d7c00bd8cc78b37f86c25f3643cfc true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Describes which components need to be connected for work. @keywords components, dependencies, calendar multiple */
export type CalendarMultipleComponents = ButtonComponentInclude & CalendarComponentInclude & CalendarWeekdaysComponentInclude & MotionAxisComponentInclude & MotionScrollComponentInclude;
/** Describes available events. @keywords events, emits, calendar multiple */
export type CalendarMultipleEmits = ModelEmits<CalendarValue> & {
    /** Emitted when a date is selected. */
    'select': [
        event: CalendarDayEvent,
        value: CalendarValue
    ];
    /** Emitted when the value changes. */
    'input': [
        event: CalendarDayEvent,
        value: CalendarValue
    ];
    /** Emitted when the value is committed. */
    'change': [
        event: CalendarDayEvent,
        value: CalendarValue
    ];
    /** Emitted when hovered date changes in range mode. */
    'hover': [
        event: CalendarDayEvent,
        date: CalendarDateString | undefined
    ];
    /** Emitted to update viewDate binding. */
    'update:viewDate': [
        viewDate: CalendarDateString
    ];
    /** Emitted when the resolved responsive layout switches. */
    'layoutChange': [
        layout: CalendarMultipleResolvedLayout
    ];
};
/** Describes available exposed properties and methods. @keywords expose, methods, calendar multiple */
export interface CalendarMultipleExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current selected value. @keywords getValue, value */
    getValue(): CalendarValue;
    /** Sets the selected value. @keywords setValue, value */
    setValue(value?: CalendarValue): void;
    /** Clears the selection. @keywords clear, selection */
    clear(): void;
    /** Returns the base displayed month date (YYYY-MM-01). @keywords getViewDate, viewDate */
    getViewDate(): CalendarDateString;
    /** Updates the base displayed month date. @keywords setViewDate, viewDate */
    setViewDate(date: CalendarDateString): void;
    /** Shifts backward by one month. @keywords previousMonth, month */
    previousMonth(): void;
    /** Shifts forward by one month. @keywords nextMonth, month */
    nextMonth(): void;
    /** Returns the active resolved layout mode. @keywords getResolvedLayout, layout */
    getResolvedLayout(): CalendarMultipleResolvedLayout;
}
/** Describes available slots. @keywords slots, calendar multiple */
export interface CalendarMultipleSlots {
    /** Custom month title heading slot. */
    monthTitle?(props: CalendarMultipleMonthItem): any;
    /** Custom weekday header cell slot. */
    weekday?(props: CalendarWeekdaySlot): any;
    /** Custom day cell content slot. */
    day?(props: CalendarDaySlot): any;
    /** Extra content slot inside each day cell. */
    dayExtra?(props: CalendarDaySlot): any;
}
/** Describes subclasses. @keywords classes, styles, calendar multiple */
export type CalendarMultipleClasses = {
    /** Root element classes. */
    main: ConstrClass;
    header: string;
    controls: string;
    months: string;
    month: string;
    monthTitle: string;
    weekdays: string;
    scroll: string;
    body: string;
};