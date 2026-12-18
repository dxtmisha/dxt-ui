// md5:dc6922dc3498cd806cf8f529bb7e951f true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type MotionFlipComponents = {};
export type MotionFlipEmits = {};
/** Exposed methods for MotionFlip component @keywords motion, flip, expose */
export interface MotionFlipExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Stops active FLIP animation and clears state @keywords stop, flip, animation */
    stop: () => void;
    /** Executes FLIP animation update around a DOM update callback @keywords update, flip, animation */
    update: (callback: MotionFlipCallback) => Promise<void>;
}
export interface MotionFlipSlots {
    /** Default slot for content elements @keywords slot, default, content */
    default?(props: any): any;
}
export type MotionFlipClasses = {
    main: ConstrClass;
    item: string;
};