// md5:18016bb815b6ec47a0380ed91a1968d4 true
export type MotionTransformPropsToken = {
    section?: boolean;
    animationHeadPosition?: 'top' | 'toBottom';
    adaptive?: 'planeAlways';
};

/** MotionTransform basic configuration properties. @keywords motion, transform, props */
export type MotionTransformPropsBasic = AriaByPropsInclude & ModelPropsOpen & {
    /** Current transformation state (v-model:open). */
    open?: boolean;
    /** Ensures the body content is rendered in the DOM regardless of open state. */
    inDom?: boolean;
    /** Element or identifier excluded from auto-close logic. */
    ignore?: HTMLElement | string;
    /** CSS selector for elements ignored by auto-close triggers. */
    ignoreSelector?: string;
    /** Enables toggling transformation state on head element click. */
    clickOpen?: boolean;
    /** Enables automatic state reset when clicking outside or pressing Escape. */
    autoClose?: boolean;
    /** Enables transition animations for smooth state changes. */
    animationShow?: boolean;
    /** HTML tag for the body element. */
    tagBody?: string;
};

/** Complete properties for the MotionTransform component. @keywords motion, transform, props */
export type MotionTransformProps = MotionTransformPropsBasic & MotionTransformPropsToken;

/** Default values for MotionTransform component properties. @keywords motion, transform, defaults */
export declare const defaultsMotionTransform: {
    animationHeadPosition: string;
    clickOpen: boolean;
    autoClose: boolean;
    animationShow: boolean;
    tagBody: string;
};