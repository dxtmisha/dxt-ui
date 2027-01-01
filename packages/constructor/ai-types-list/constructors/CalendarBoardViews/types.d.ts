// md5:959936cf825711c13226daf757e60a06 true
export type CalendarBoardViewsComponents = SegmentControlComponentInclude;
/** Event contract for view selection and active view changes. @keywords calendar board views emits events select change model */
export type CalendarBoardViewsEmits = ModelEmits<CalendarBoardView> & {
    /** Fired when a user selects a view. @keywords select view event */
    select: [view: CalendarBoardView];
    /** Fired when the active view changes. @keywords change view event */
    change: [view: CalendarBoardView];
};
/** Exposed public API for reading and setting the calendar board view. @keywords calendar board views expose getValue setValue getViews */
export interface CalendarBoardViewsExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the currently selected view. @keywords getValue current view */
    getValue(): CalendarBoardView | undefined;
    /** Programmatically selects a view. @keywords setValue select view */
    setValue(view: CalendarBoardView): void;
    /** Returns the resolved list of visible views. @keywords getViews visible views list */
    getViews(): readonly CalendarBoardView[];
}
export interface CalendarBoardViewsSlots {}
export type CalendarBoardViewsClasses = {
    /** Root element classes. @keywords main root classes */
    main: ConstrClass;
};