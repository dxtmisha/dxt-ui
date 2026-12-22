// md5:a7e6b71704610572d66e8f048e63446b true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required to be connected for this component to work. @keywords AreaComponents components dependencies */
export type AreaComponents = {};
/** Available events emitted by the component. @keywords AreaEmits events */
export type AreaEmits = {};
/** Public API exposed by the component instance. @keywords AreaExpose expose API */
export interface AreaExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Available slots of the component. @keywords AreaSlots slots */
export type AreaSlots = Record<string, (props?: Record<string, unknown>) => any>;
/** CSS class names of the component subclasses. @keywords AreaClasses classes */
export type AreaClasses = {
    /** Main class. @keywords main class */
    main: ConstrClass;
};