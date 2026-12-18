// md5:29a0c0f06a7dd560d4b0894639e024c9 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TooltipComponents = ArrowComponentInclude;
export type TooltipEmits = {
    /** Triggered when tooltip open state changes @keywords event, open, state */
    tooltip: [open: boolean];
};
export interface TooltipExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Toggles the tooltip open state @keywords toggle, open, flash */
    toggle(open: boolean, flash?: boolean): Promise<void>;
}
export interface TooltipSlots extends LabelSlots, DescriptionSlots {
    /** Slot for the control element triggering the tooltip @keywords slot, control, trigger */
    control?(props: TooltipControl): any;
    /** Slot for the tooltip body content @keywords slot, body, content */
    body?(): any;
}
export type TooltipClasses = {
    main: ConstrClass;
    label: string;
    description: string;
    body: string;
};