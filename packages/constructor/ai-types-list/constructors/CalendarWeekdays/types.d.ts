// md5:4c8b8f14fd57d9accbabc484e8930bf5 true
export type CalendarWeekdaysComponents = {};
export type CalendarWeekdaysEmits = {};
/** Available exposed properties and methods. */
export interface CalendarWeekdaysExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the localized ordered weekday items. @keywords weekday list getList calendar */
    getList(): readonly CalendarWeekdayItem[];
}
/** Available slots. */
export interface CalendarWeekdaysSlots {
    /** Custom weekday header cell slot. @keywords weekday slot header cell */
    default?(props: CalendarWeekdaySlot): any;
}
/** Available subclasses. */
export type CalendarWeekdaysClasses = {
    /** Root element classes. @keywords root classes */
    main: ConstrClass;
    item: string;
};