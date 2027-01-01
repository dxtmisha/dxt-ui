// md5:d01d40b0b7874f0e6b8899322e028d6d true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required by CalendarSelect. @keywords calendar select components dependencies */
export type CalendarSelectComponents = ButtonComponentInclude & CalendarComponentInclude & MotionAxisComponentInclude & ScrollbarComponentInclude;
/** CalendarSelect event payloads. @keywords calendar select events emits */
export type CalendarSelectEmits = ModelEmits<CalendarValue> & {
    /** Emitted when a date is selected. @keywords select date event */
    'select': [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the value changes from interaction. @keywords input value change */
    'input': [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the value is committed. @keywords change commit */
    'change': [event: CalendarDayEvent, value: CalendarValue];
    /** Emitted when the hovered date changes in range mode. @keywords hover date range */
    'hover': [event: CalendarDayEvent, date: CalendarDateString | undefined];
    /** Emitted to update the viewDate binding. @keywords update viewDate */
    'update:viewDate': [viewDate: CalendarDateString];
    /** Emitted to update the viewMode binding. @keywords update viewMode */
    'update:viewMode': [viewMode: CalendarSelectViewMode];
    /** Emitted when the viewed month, year, or mode changes. @keywords viewChange month year mode */
    'viewChange': [event: CalendarSelectViewEvent];
};
/** Exposed CalendarSelect API. @keywords calendar select expose api */
export interface CalendarSelectExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Gets the current selected value. @keywords get value selected */
    getValue(): CalendarValue;
    /** Sets the selected value. @keywords set value selected */
    setValue(value?: CalendarValue): void;
    /** Clears the current selection. @keywords clear selection */
    clear(): void;
    /** Gets the active viewed date (YYYY-MM-01). @keywords get viewDate */
    getViewDate(): CalendarDateString;
    /** Sets the active viewed date. @keywords set viewDate */
    setViewDate(date: CalendarDateString): void;
    /** Gets the active view mode. @keywords get viewMode */
    getViewMode(): CalendarSelectViewMode;
    /** Sets the active view mode. @keywords set viewMode */
    setViewMode(mode: CalendarSelectViewMode): void;
    /** Navigates to the previous month. @keywords previous month navigation */
    previousMonth(): void;
    /** Navigates to the next month. @keywords next month navigation */
    nextMonth(): void;
    /** Navigates to the current month. @keywords today current month navigation */
    goToToday(): void;
}
/** CalendarSelect slot definitions. @keywords calendar select slots */
export interface CalendarSelectSlots {
    /** Custom header slot overriding month/year controls. @keywords header slot custom */
    header?(props: CalendarSelectViewEvent): any;
    /** Custom weekday header cell slot. @keywords weekday slot */
    weekday?(props: CalendarWeekdaySlot): any;
    /** Custom day cell content slot. @keywords day slot */
    day?(props: CalendarDaySlot): any;
    /** Extra content slot rendered inside each day cell. @keywords dayExtra slot */
    dayExtra?(props: CalendarDaySlot): any;
}
/** CalendarSelect CSS class names. @keywords calendar select classes css */
export type CalendarSelectClasses = {
    /** Root element classes. @keywords main root class */
    main: ConstrClass;
    /** Header class. @keywords header class */
    header: string;
    /** Title class. @keywords title class */
    title: string;
    /** Controls class. @keywords controls class */
    controls: string;
    /** Body class. @keywords body class */
    body: string;
    /** Period class. @keywords period class */
    period: string;
    /** Period grid class. @keywords periodGrid class */
    periodGrid: string;
    /** Period item class. @keywords periodItem class */
    periodItem: string;
};