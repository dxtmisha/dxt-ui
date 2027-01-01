// md5:ed25758f2ea232e864b744e8caa1fe4a true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required by calendar item. @keywords calendar item components */
export type CalendarItemComponents = RippleComponentInclude;
/** Events emitted by calendar item. @keywords calendar item events emits */
export type CalendarItemEmits = {
    /** Fired when day button is clicked. @keywords calendar item select click */
    select: [event: MouseEvent, value?: CalendarDateString];
    /** Fired when pointer enters day cell. @keywords calendar item hover pointer */
    hover: [event: MouseEvent, value?: CalendarDateString];
    /** Fired when day button receives focus. @keywords calendar item focus button */
    focus: [event: FocusEvent, value?: CalendarDateString];
};
/** Exposed calendar item API. @keywords calendar item expose api */
export interface CalendarItemExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Moves DOM focus to inner day button. @keywords calendar item focus button */
    focus(): void;
}
/** Calendar item slots. @keywords calendar item slots */
export interface CalendarItemSlots {
    /** Custom day button content slot. @keywords calendar item slot default button */
    default?(props: CalendarItemSlotProps): any;
    /** Extra content slot rendered inside gridcell outside button. @keywords calendar item slot extra gridcell */
    extra?(props: CalendarItemSlotProps): any;
}
/** Calendar item CSS classes. @keywords calendar item classes */
export type CalendarItemClasses = {
    /** Root element class. @keywords calendar item classes main */
    main: ConstrClass;
    /** Day button class. @keywords calendar item classes day */
    day: string;
    /** Day label class. @keywords calendar item classes day label */
    dayLabel: string;
    /** Extra content class. @keywords calendar item classes extra */
    extra: string;
};