// md5:bc59b3279e4f76a5c182e84c4205355b true
import type { ConstrBind } from '@dxtmisha/functional';
export type MotionTransformHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
/** Event payload options for MotionTransform transforms. @keywords motion transform emit event options open type */
export type MotionTransformEmitOptions = {
    /** Source area: head, body, top, or script. */
    type: 'head' | 'body' | 'top' | 'script';
    /** Open state after transform. */
    open: boolean;
};
/** CSS class map for MotionTransform visibility and interaction states. @keywords motion transform class list css show open window click */
export type MotionTransformClassList = {
    /** Show state class. */
    show: string;
    /** Open state class. */
    open: string;
    /** Window mode class. */
    window: string;
    /** Click feedback class. */
    click: string;
    /** Ignore element class. */
    none: string;
    /** Global ignore class. */
    noneGlobal: string;
    /** Close trigger class. */
    close: string;
};
/** CSS custom property names for MotionTransform layout and scale. @keywords motion transform style css variables layout scale */
export type MotionTransformStyle = {
    /** Context width CSS variable. */
    contextWidth: string;
    /** Context height CSS variable. */
    contextHeight: string;
    /** Head scale CSS variable. */
    headScale: string;
    /** Top position CSS variable. */
    top: string;
    /** Left position CSS variable. */
    left: string;
    /** Head width CSS variable. */
    headWidth: string;
    /** Height CSS variable. */
    height: string;
    /** Scale CSS variable. */
    scale: string;
    /** Head height CSS variable. */
    headHeight: string;
    /** Body height CSS variable. */
    bodyHeight: string;
};
/** Slot props for MotionTransform head and body content. @keywords motion transform control slot props isOpen binds */
export type MotionTransformControlItem = {
    /** Reactive open state. */
    isOpen: boolean;
    /** Visible or preparing to show. */
    isShow: boolean;
    /** Helper CSS classes. */
    classes: MotionTransformClassList;
    /** Control element ID. */
    idControl: string;
    /** Body element ID. */
    idBody: string;
    /** Binding attributes for the element. */
    binds: AriaList;
};
/** Component map for including MotionTransform. @keywords motion transform include component */
export type MotionTransformComponentInclude = {
    /** MotionTransform component key. */
    motionTransform?: object;
};
/** Event map for MotionTransform include. @keywords motion transform emits include transform */
export type MotionTransformEmitsInclude = {
    /** Transform event with native event and options. */
    transform: MotionTransformEmits['transform'];
    /** Lightweight transform event with options only. */
    transformLite: MotionTransformEmits['transformLite'];
};
/** Expose contract for accessing the MotionTransform instance. @keywords motion transform expose getMotionTransformElement */
export interface MotionTransformExposeInclude extends MotionTransformExpose {
    /** Returns the MotionTransform component instance. */
    getMotionTransformElement(): ConstrBind<MotionTransformExpose> | undefined;
}
/** Props for including and configuring MotionTransform. @keywords motion transform props include open clickOpen autoClose attrs */
export interface MotionTransformPropsInclude<MotionTransform extends MotionTransformProps = MotionTransformProps> {
    /** Open state. */
    open?: boolean;
    /** Head click opens the component. */
    clickOpen?: boolean;
    /** Auto close when clicking outside. */
    autoClose?: boolean;
    /** Additional attributes for MotionTransform. */
    motionTransformAttrs?: ConstrBind<MotionTransform>;
}
/** CSS variable name for MotionTransform body type. @keywords motion transform type body css variable */
export declare const __MOTION_TRANSFORM_TYPE_BODY_NAME = "--sys-type-body";