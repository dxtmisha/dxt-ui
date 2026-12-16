// md5:2f73e41047ab84b42fae2cef52fcbdb2 true
export type MotionTransformPropsToken = {
    section?: boolean;
    animationHeadPosition?: 'top' | 'toBottom';
    adaptive?: 'planeAlways';
};
/** Basic properties for the MotionTransform component @keywords MotionTransform, props, animation, autoClose */
export type MotionTransformPropsBasic = AriaByPropsInclude & ModelPropsOpen & {
    /** Current transformation state (v-model:open) */
    open?: boolean;
    /** Renders body content in DOM regardless of open state */
    inDom?: boolean;
    /** Element or identifier excluded from auto-close logic */
    ignore?: HTMLElement | string;
    /** CSS selector for elements ignored by auto-close triggers */
    ignoreSelector?: string;
    /** Toggles transformation state on head element click */
    clickOpen?: boolean;
    /** Resets state automatically on outside click */
    autoClose?: boolean;
    /** Enables transition animations for state changes */
    animationShow?: boolean;
    /** HTML tag for the body element */
    tagBody?: string;
};
export type MotionTransformProps = MotionTransformPropsBasic & MotionTransformPropsToken;
/** Default property values for MotionTransform @keywords MotionTransform, defaults */
export declare const defaultsMotionTransform: {
    animationHeadPosition: string;
    clickOpen: boolean;
    autoClose: boolean;
    animationShow: boolean;
    tagBody: string;
};