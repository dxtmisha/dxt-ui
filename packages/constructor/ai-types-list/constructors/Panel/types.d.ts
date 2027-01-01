// md5:2cfbc91544c3e11575d3a6bcf268bf69 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected components required for the panel to work. @keywords panel components dependencies */
export type PanelComponents = {};
/** Events emitted by the panel. @keywords panel events emits */
export type PanelEmits = {};
/** Public API exposed by the panel. @keywords panel expose api */
export interface PanelExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Slots available in the panel. @keywords panel slots */
export interface PanelSlots {
    /** Main content slot. @keywords panel content default slot */
    default?(props?: Record<string, unknown>): any;
}
/** CSS classes of panel sub-elements. @keywords panel classes styles */
export type PanelClasses = {
    /** Root element classes. @keywords root main class */
    main: ConstrClass;
};