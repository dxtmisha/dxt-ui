// md5:302ca694459dfb87043e19fbd2177630 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type MotionTransformComponents = {};
/** Emitted events for the MotionTransform component. @keywords emits, events, transform */
export type MotionTransformEmits = ModelEmitsOpen & {
    /** Fired upon transformation completion. @keywords transform, event */
    transform: [event: Event | undefined, options: MotionTransformEmitOptions];
    /** Fired as a lightweight transformation event. @keywords transform, lite, event */
    transformLite: [options: MotionTransformEmitOptions];
};
/** Exposed public API methods for MotionTransform. @keywords expose, ref, methods */
export interface MotionTransformExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Checks if the component is shown or preparing to display. @keywords show, visible, state */
    isShow(): boolean;
    /** Returns the current open visibility state. @keywords open, state, get */
    getOpen(): boolean;
    /** Sets the open visibility state. @keywords open, state, set */
    setOpen(open: boolean): void;
    /** Transitions to the opening state. @keywords open, show, transition */
    toOpen(): void;
    /** Transitions to the closing state. @keywords close, hide, transition */
    toClose(): void;
    /** Toggles the open visibility state. @keywords toggle, open, close */
    toggle(): void;
}
export interface MotionTransformSlots {
    /** Head slot for control elements. @keywords slot, head, controls */
    head?(props: MotionTransformControlItem): any;
    /** Body slot for main content. @keywords slot, body, content */
    body?(props: MotionTransformControlItem): any;
}
export type MotionTransformClasses = {
    main: ConstrClass;
    context: string;
    head: string;
    body: string;
    backdrop: string;
    scrim: string;
    clickNone: string;
};