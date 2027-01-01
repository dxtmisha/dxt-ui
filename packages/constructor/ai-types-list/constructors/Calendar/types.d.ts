// md5:e454c3c17fc68f62fde1c8e47472e3cd true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CalendarComponents = CalendarItemComponentInclude & CalendarWeekdaysComponentInclude;
/** Available calendar emitted events. @keywords calendar events emits */
export type CalendarEmits = ModelEmits<CalendarValue> & {
    /** Fired when a date is selected. @keywords select date */
    select: [event: CalendarDayEvent, value: CalendarValue];
    /** Fired when the value changes from user interaction. @keywords input change */
    input: [event: CalendarDayEvent, value: CalendarValue];
    /** Fired when the value is committed. @keywords change commit */
    change: [event: CalendarDayEvent, value: CalendarValue];
    /** Fired when the hovered date changes in range mode. @keywords hover range */
    hover: [event: CalendarDayEvent, date: CalendarDateString | undefined];
    /** Fired when keyboard navigation requests another month. @keywords navigate keyboard month */
    navigate: [event: CalendarNavigateEvent];
};
/** Available calendar exposed properties and methods. @keywords calendar expose api */
export interface CalendarExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current selected value. @keywords get value */
    getValue(): CalendarValue;
    /** Sets the selected value. @keywords set value */
    setValue(value?: CalendarValue): void;
    /** Clears the current selection. @keywords clear */
    clear(): void;
    /** Selects a date programmatically. @keywords select date */
    selectDate(date: CalendarDateString): void;
    /** Sets or clears the hovered date preview. @keywords hover preview */
    setHoveredDate(date?: CalendarDateString): void;
    /** Moves keyboard focus to the specified or active date. @keywords focus date keyboard */
    focusDate(date?: CalendarDateString): void;
}
/** Available calendar slots. @keywords calendar slots */
export interface CalendarSlots {
    /** Custom weekday header cell slot. @keywords weekday slot */
    weekday?(props: CalendarWeekdaySlot): any;
    /** Custom day cell content slot. @keywords day slot */
    day?(props: CalendarDaySlot): any;
    /** Extra content slot inside the day cell. @keywords day extra slot */
    dayExtra?(props: CalendarDaySlot): any;
}
/** Available calendar subclass class maps. @keywords calendar classes */
export type CalendarClasses = {
    /** Root element classes. @keywords main root */
    main: ConstrClass;
    weekdays: string;
    body: string;
    week: string;
    item: string;
};