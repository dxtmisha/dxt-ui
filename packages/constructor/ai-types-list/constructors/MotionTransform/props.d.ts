// md5:21a6364d67da964c7a417ab3708f2c6f true
type MotionTransformPropsToken = {
    section?: boolean;
    animationHeadPosition?: 'top' | 'toBottom';
    adaptive?: 'planeAlways';
};
/** Basic props for the MotionTransform component. @keywords MotionTransform props transform */
export type MotionTransformPropsBasic = AriaByPropsInclude & ModelPropsOpen & {
    /** Current transformation state (v-model:open) */
    open?: boolean;
    /** Render body in DOM regardless of open state */
    inDom?: boolean;
    /** Element or selector excluded from auto-close */
    ignore?: HTMLElement | string;
    /** CSS selector for elements ignored by auto-close triggers */
    ignoreSelector?: string;
    /** Toggle state on head click */
    clickOpen?: boolean;
    /** Auto-reset state on outside click */
    autoClose?: boolean;
    /** Enable transition animations */
    animationShow?: boolean;
    /** HTML tag for body element */
    tagBody?: string;
};
/** Incoming props composed of basic and token props. @keywords MotionTransform props */
export type MotionTransformProps = MotionTransformPropsBasic & MotionTransformPropsToken;
/** Default values for MotionTransform props. @keywords defaults MotionTransform */
export declare const defaultsMotionTransform: {
    animationHeadPosition: string;
    clickOpen: boolean;
    autoClose: boolean;
    animationShow: boolean;
    tagBody: string;
};