// md5:84192b20a4cccf2300c77a89ef3f4bf8 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Options for MotionTransform events @keywords motion, transform, emit, options */
export type MotionTransformEmitOptions = {
    /** Source area type */
    type: 'head' | 'body' | 'top' | 'script';
    /** Open state after transform */
    open: boolean;
};
/** CSS class names for MotionTransform styling @keywords motion, transform, classes, css */
export type MotionTransformClassList = {
    show: string;
    open: string;
    window: string;
    click: string;
    /** Ignore element class */
    none: string;
    /** Global ignore class */
    noneGlobal: string;
    close: string;
};
/** CSS variable names for MotionTransform layout @keywords motion, transform, style, css-vars */
export type MotionTransformStyle = {
    contextWidth: string;
    contextHeight: string;
    headScale: string;
    top: string;
    left: string;
    headWidth: string;
    height: string;
    scale: string;
    headHeight: string;
    bodyHeight: string;
};
/** Slot props passed to MotionTransform head and body slots @keywords motion, transform, slot, control */
export type MotionTransformControlItem = {
    isOpen: boolean;
    /** Visible or preparing to show */
    isShow: boolean;
    classes: MotionTransformClassList;
    idControl: string;
    idBody: string;
    /** ARIA and control binding attributes */
    binds: AriaRoleControlPropsInclude;
};
export type MotionTransformComponentInclude = {
    motionTransform?: object;
};
/** Event map for MotionTransform integration @keywords motion, transform, emits, events */
export type MotionTransformEmitsInclude = {
    transform: MotionTransformEmits['transform'];
    transformLite: MotionTransformEmits['transformLite'];
};
/** Exposed API interface for MotionTransform integration @keywords motion, transform, expose */
export interface MotionTransformExposeInclude extends MotionTransformExpose {
    /** Returns the MotionTransform component instance @keywords get, motion, transform, element, instance */
    getMotionTransformElement(): ConstrBind<MotionTransformExpose> | undefined;
}
/** Props for including and configuring MotionTransform @keywords motion, transform, props, include */
export interface MotionTransformPropsInclude<MotionTransform extends MotionTransformProps = MotionTransformProps> {
    open?: boolean;
    /** Click on head opens component */
    clickOpen?: boolean;
    /** Auto close on outside click */
    autoClose?: boolean;
    /** Additional attributes passed to MotionTransform */
    motionTransformAttrs?: ConstrBind<MotionTransform>;
}
/** CSS variable name for MotionTransform body type @keywords motion, transform, css-var */
export declare const __MOTION_TRANSFORM_TYPE_BODY_NAME = "--sys-type-body";