// md5:a097037eddfe161e3a6c8ba48834516f true
import type { ConstrClass } from '@dxtmisha/functional';
export type MotionTransformComponents = {};
export type MotionTransformEmits = ModelEmitsOpen & {
    /** Emitted when transformation completes @keywords transform, complete */
    transform: [event: Event | undefined, options: MotionTransformEmitOptions];
    /** Emitted for lightweight transformation updates @keywords transformLite, transform */
    transformLite: [options: MotionTransformEmitOptions];
};
export interface MotionTransformExpose {
    /** Checks if component is shown or preparing to display @keywords show, visible, state */
    isShow(): boolean;
    /** Returns current open visibility state @keywords open, visibility, state */
    getOpen(): boolean;
    /** Sets open visibility state @keywords open, set, visibility */
    setOpen(open: boolean): void;
    /** Transitions component to open state @keywords open, transition, show */
    toOpen(): void;
    /** Transitions component to closed state @keywords close, transition, hide */
    toClose(): void;
    /** Toggles open visibility state @keywords toggle, open, close */
    toggle(): void;
}
export interface MotionTransformSlots {
    /** Head slot for control elements @keywords slot, head, controls */
    head?(props: MotionTransformControlItem): any;
    /** Body slot for main content @keywords slot, body, content */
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