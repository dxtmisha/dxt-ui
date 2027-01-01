// md5:0c02ff0bb18f41929a93968af4abc7e0 true
/** CalendarItem design token state flags */
type CalendarItemPropsToken = {
    selected?: boolean;
    today?: boolean;
    rangeStart?: boolean;
    rangeEnd?: boolean;
    inRange?: boolean;
    inHoverRange?: boolean;
    hoverStart?: boolean;
    hoverEnd?: boolean;
    outside?: boolean;
    hidden?: boolean;
    edgeStart?: boolean;
    edgeEnd?: boolean;
    focused?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties of the CalendarItem component */
export type CalendarItemPropsBasic = EnabledProps & RipplePropsInclude & SkeletonPropsInclude & {
    /** Canonical ISO date string (YYYY-MM-DD) @keywords date value iso calendar */
    value?: CalendarDateString;
    /** Visible day label @keywords label text day display */
    label?: string | number;
    /** Fully localized date label for assistive technologies @keywords aria accessibility screen-reader */
    ariaLabel?: string;
    /** Roving keyboard tabindex value @keywords tabindex keyboard roving focus */
    tabindex?: number;
    /** Full day view object for custom slots @keywords item day view slot */
    item?: CalendarDayView;
};
/** Incoming properties of the CalendarItem component @keywords props calendar-item */
export type CalendarItemProps = CalendarItemPropsBasic & CalendarItemPropsToken;
/** Default property values for the CalendarItem component @keywords defaults calendar-item */
export declare const defaultsCalendarItem: CalendarItemProps;
export {};