// md5:e71cc047acb3b3e3d4c0019c351afc92 true
import type { ConstrClass } from '@dxtmisha/functional';
export type MotionAxisComponents = {};
export type MotionAxisEmits = ModelEmitsSelected<MotionAxisSelectedValue> & {
    /** Axis motion event. @keywords motion, axis */
    motionAxis: [options: MotionAxisEmitOptions];
    /** Animation start event. @keywords start, animation */
    start: [selected: MotionAxisSelectedValue];
    /** Animation end event. @keywords end, animation */
    end: [selected: MotionAxisSelectedValue];
};
export interface MotionAxisExpose {
    /** Navigates to the previous element. @keywords back, prev, navigation */
    back(): void;
    /** Navigates to the next element. @keywords next, forward, navigation */
    next(): void;
    /** Navigates to the specified element. @keywords to, target, navigate */
    to(selected: MotionAxisSelectedValue): void;
    /** Navigates to the top element. @keywords top, vertical, navigation */
    top(selected: MotionAxisSelectedValue): void;
    /** Navigates to the right element. @keywords right, horizontal, navigation */
    right(selected: MotionAxisSelectedValue): void;
    /** Navigates to the bottom element. @keywords bottom, vertical, navigation */
    bottom(selected: MotionAxisSelectedValue): void;
    /** Navigates to the left element. @keywords left, horizontal, navigation */
    left(selected: MotionAxisSelectedValue): void;
    /** Navigates down to the specified element. @keywords down, vertical, navigation */
    down(selected: MotionAxisSelectedValue): void;
    /** Navigates up to the specified element. @keywords up, vertical, navigation */
    up(selected: MotionAxisSelectedValue): void;
}
export type MotionAxisSlots = {
    [K in string]?: (props: any) => any;
};
export type MotionAxisClasses = {
    main: ConstrClass;
    slide: string;
};