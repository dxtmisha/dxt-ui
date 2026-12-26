// md5:37a8677e63384b9fbdb93ca85feb7f9d true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component dependencies for tooltip. @keywords tooltip components dependencies */
export type TooltipComponents = ArrowComponentInclude;
/** Tooltip event map. @keywords tooltip events emit open */
export type TooltipEmits = {
    /** Emitted when tooltip open state changes. @keywords tooltip open change event */
    tooltip: [open: boolean];
};
/** Tooltip exposed API. @keywords tooltip expose api toggle */
export interface TooltipExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Toggles tooltip open state. @keywords tooltip toggle open flash */
    toggle(open: boolean, flash?: boolean): Promise<void>;
}
/** Tooltip slots. @keywords tooltip slots control body */
export interface TooltipSlots extends LabelSlots, DescriptionSlots {
    /** Control element that triggers the tooltip. @keywords tooltip control slot trigger */
    control?(props: TooltipControl): any;
    /** Tooltip body content. @keywords tooltip body slot content */
    body?(): any;
}
/** Tooltip CSS class map. @keywords tooltip classes css */
export type TooltipClasses = {
    main: ConstrClass;
    label: string;
    description: string;
};