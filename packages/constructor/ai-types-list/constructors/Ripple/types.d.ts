// md5:ca21bacc5f668ceecd8cfbe5ac27bf3e true
import type { ConstrClass, ImageCoordinator, ConstrExpose } from '@dxtmisha/functional';
export type RippleComponents = {};
export type RippleEmits = {};
/** Exposed ripple component API and DOM element reference @keywords ripple, expose, methods */
export interface RippleExpose extends ConstrExpose<HTMLSpanElement, object> {
    /** Adds a ripple element at the specified coordinates or center @keywords ripple, add, coordinates */
    add(coordinator?: Readonly<ImageCoordinator>): void;
    /** Adds a ripple element at the center @keywords ripple, addCenter, center */
    addCenter(): void;
}
export interface RippleSlots {}
export type RippleClasses = {
    main: ConstrClass;
    item: string;
};