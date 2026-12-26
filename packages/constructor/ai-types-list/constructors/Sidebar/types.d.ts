// md5:d16773a53154048e5b8edfd8252fcb64 true
import type { ConstrClass } from '@dxtmiha/functional';
export type SidebarComponents = {};
export type SidebarEmits = {
    'update:open': [value: boolean];
    'update:modelOpen': [value: boolean];
};
/** Public methods to control sidebar visibility. @keywords sidebar expose api */
export interface SidebarExpose {
    /** Gets current sidebar open state. @keywords sidebar open state get */
    getOpen(): boolean;
    /** Sets sidebar open state. @keywords sidebar open state set */
    setOpen(open: boolean): void;
    /** Opens sidebar with transition. @keywords sidebar open transition */
    toOpen(): void;
    /** Closes sidebar with transition. @keywords sidebar close transition */
    toClose(): void;
    /** Toggles sidebar open state. @keywords sidebar toggle switch */
    toggle(): void;
}
/** Slot definitions for sidebar content. @keywords sidebar slots */
export interface SidebarSlots {
    /** Default slot content for sidebar panel. @keywords sidebar slot default content */
    default?(props: SidebarSlotProps): any;
}
export type SidebarClasses = {
    main: ConstrClass;
    backdrop: string;
    panel: string;
};