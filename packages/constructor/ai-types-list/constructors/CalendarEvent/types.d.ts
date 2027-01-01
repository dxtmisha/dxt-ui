// md5:d13a2d350cacba4a98befd6b445ac1d3 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Interfaces describing components required for calendar event functionality. @keywords calendar components includes icon ripple */
export type CalendarEventComponents = IconComponentInclude & RippleComponentInclude;
/** Available events emitted by calendar event item. @keywords calendar emits events click */
export type CalendarEventEmits = {
    /** Emitted when the interactive event item is clicked. @keywords calendar click event */
    click: [event: MouseEvent];
};
/** Exposed API surface of calendar event component. @keywords calendar expose api */
export interface CalendarEventExpose extends ConstrExpose<HTMLElement, object> {
}
/** Available slots for calendar event component. @keywords calendar slots label description */
export interface CalendarEventSlots extends LabelSlots, DescriptionSlots {
}
/** CSS class definitions for calendar event component. @keywords calendar classes css styles */
export type CalendarEventClasses = {
    /** Root element class. @keywords calendar root main class */
    main: ConstrClass;
    /** Icon element class. @keywords calendar icon class */
    icon: string;
    /** Dot indicator element class. @keywords calendar dot indicator class */
    dot: string;
    /** Time element class. @keywords calendar time class */
    time: string;
    /** Label element class. @keywords calendar label class */
    label: string;
    /** Description element class. @keywords calendar description class */
    description: string;
};