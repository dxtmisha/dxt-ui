// md5:7d24ff882c46e3dd545e7543c04a9c73 true
import type { ConstrClass, ImageCoordinator } from '@dxtmisha/functional';
export type RippleComponents = {};
export type RippleEmits = {};
/** Exposed methods for the Ripple component @keywords ripple, expose */
export interface RippleExpose {
    /** Adds a ripple element at the specified coordinates or center @keywords ripple, add, coordinates, center */
    add(coordinator?: Readonly<ImageCoordinator>): void;
    /** Adds a ripple element at the center @keywords ripple, add, center */
    addCenter(): void;
}
export interface RippleSlots {}
export type RippleClasses = {
    main: ConstrClass;
    item: string;
};