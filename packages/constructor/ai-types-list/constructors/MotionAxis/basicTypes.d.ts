// md5:153e638b5c67f6f5d96ddf810e3f6888 true
import type { ConstrBind } from '@dxtmisha/functional';

export type MotionAxisSelectedValue = string | undefined;

/** CSS class names mapping for transition states. @keywords motion axis slide classes */
export type MotionAxisClassStatus = {
    main: string;
    previous: string;
    preparation: string;
    active: string;
};

export type MotionAxisEmitType = 'start' | 'end';

/** Payload options for motion axis transition events. @keywords motion axis emit options */
export type MotionAxisEmitOptions = {
    type: MotionAxisEmitType;
    selected?: MotionAxisSelectedValue;
    previous?: MotionAxisSelectedValue;
    preparation?: MotionAxisSelectedValue;
    active?: MotionAxisSelectedValue;
};

/** Component registration map for MotionAxis inclusion. @keywords motion axis component include */
export type MotionAxisComponentInclude = {
    motionAxis?: object;
};

/** Emits map definition for MotionAxis inclusion. @keywords motion axis emits include */
export type MotionAxisEmitsInclude = {
    motionAxis: [options: MotionAxisEmitOptions];
};

/** Props contract for components integrating MotionAxis. @keywords motion axis props */
export type MotionAxisPropsInclude<MotionAxis extends MotionAxisPropsBasic = MotionAxisPropsBasic> = {
    selected?: MotionAxisSelectedValue;
    motionAxisAttrs?: ConstrBind<MotionAxis>;
};