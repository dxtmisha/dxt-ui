// md5:6570c36bbe555d8900a35274b5c26a4d true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type AnchorComponents = TooltipComponentInclude & IconComponentInclude;
export type AnchorEmits = {};
export interface AnchorExpose extends ConstrExpose<HTMLAnchorElement, object> {
    /** Navigates to the specified target. @keywords anchor, go, navigate, target */
    go(): void;
}
export interface AnchorSlots extends LabelSlots, TooltipSlotsInclude {
}
export type AnchorClasses = {
    main: ConstrClass;
    label: string;
};