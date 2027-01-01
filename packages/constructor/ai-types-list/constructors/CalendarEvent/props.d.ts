// md5:e0d6c5b91cfad3aef2d0b5702fab7b32 true
type CalendarEventPropsToken = {
    allDay?: boolean;
    card?: boolean;
    continuedStart?: boolean;
    continuedEnd?: boolean;
    compact?: boolean;
    selected?: boolean;
    disabled?: boolean;
    readonly?: boolean;
};
/** Basic properties of the CalendarEvent component. @keywords calendar event time dot tag */
export type CalendarEventPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = AriaLabelPropsInclude & DescriptionProps & EnabledProps & IconPropsInclude<Icon> & LabelProps & RipplePropsInclude & {
    /** Optional formatted time label (e.g. '09:30' or '09:30 – 10:30'). */
    time?: string;
    /** Displays a leading color dot when no icon is provided. */
    dot?: boolean;
    /** Root HTML element tag. */
    tag?: CalendarEventTag;
};
/** Incoming properties of CalendarEvent. @keywords props properties CalendarEvent */
export type CalendarEventProps = CalendarEventPropsBasic & CalendarEventPropsToken;
/** Default values for CalendarEvent properties. @keywords defaults CalendarEvent */
export declare const defaultsCalendarEvent: {
    dot: boolean;
    tag: "button";
};