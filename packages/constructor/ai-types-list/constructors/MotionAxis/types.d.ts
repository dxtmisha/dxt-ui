// md5:d4d8dce75f62a0cac7734eb623729d99 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type MotionAxisComponents = {};
/** Available events for motion axis @keywords emits, events, motionAxis, animation */
export type MotionAxisEmits = ModelEmitsSelected<MotionAxisSelectedValue> & {
    /** Triggered on axis motion @keywords motionAxis, event, axis */
    motionAxis: [
        options: MotionAxisEmitOptions
    ];
    /** Triggered when animation starts @keywords start, animation, event */
    start: [
        selected: MotionAxisSelectedValue
    ];
    /** Triggered when animation ends @keywords end, animation, event */
    end: [
        selected: MotionAxisSelectedValue
    ];
};
/** Exposed navigation and control methods @keywords expose, navigation, controls, motionAxis */
export interface MotionAxisExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Navigates to the previous element @keywords back, previous, navigation */
    back(): void;
    /** Navigates to the next element @keywords next, navigation */
    next(): void;
    /** Navigates to the specified element @keywords to, select, navigation */
    to(selected: MotionAxisSelectedValue): void;
    /** Navigates to the top element @keywords top, direction, navigation */
    top(selected: MotionAxisSelectedValue): void;
    /** Navigates to the right element @keywords right, direction, navigation */
    right(selected: MotionAxisSelectedValue): void;
    /** Navigates to the bottom element @keywords bottom, direction, navigation */
    bottom(selected: MotionAxisSelectedValue): void;
    /** Navigates to the left element @keywords left, direction, navigation */
    left(selected: MotionAxisSelectedValue): void;
    /** Moves down to the specified element @keywords down, direction, navigation */
    down(selected: MotionAxisSelectedValue): void;
    /** Moves up to the specified element @keywords up, direction, navigation */
    up(selected: MotionAxisSelectedValue): void;
}
export type MotionAxisSlots = {
    [K in string]?: (props: any) => any;
};
export type MotionAxisClasses = {
    main: ConstrClass;
    slide: string;
};