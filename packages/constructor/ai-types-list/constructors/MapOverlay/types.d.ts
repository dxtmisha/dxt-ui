// md5:113fdc1b71c5cc66e829f3cbdcb0ab52 true
import type { ConstrClass } from '@dxtmisha/functional';
/** Interface describing which components must be connected to work. @keywords MapOverlay components connect */
export type MapOverlayComponents = {};
/** Type describing available events. @keywords MapOverlay events emits */
export type MapOverlayEmits = {};
/** Type describing available exposed properties. @keywords MapOverlay expose getId */
export interface MapOverlayExpose {
    /** Returns the resolved overlay identifier. @keywords getId identifier overlay */
    getId: () => string;
}
/** Type describing available slots. @keywords MapOverlay slots */
export interface MapOverlaySlots {}
/** Type describing subclasses. @keywords MapOverlay classes */
export type MapOverlayClasses = {
    /** Root element classes. @keywords main classes root */
    main: ConstrClass;
};