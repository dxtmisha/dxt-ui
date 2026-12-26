// md5:fd51595a4ee79a031c79cc644155719e true
type MotionTransformPropsToken = {
    section?: boolean;
    animationHeadPosition?: 'top' | 'toBottom';
    adaptive?: 'planeAlways';
};

/** Basic properties of the MotionTransform component. @keywords motion transform props */
export type MotionTransformPropsBasic = AriaByPropsInclude & ModelPropsOpen & TextClosePropsInclude & {
    /** Current transformation state (v-model:open). */
    open?: boolean;
    /** Ensures body content is rendered in DOM regardless of open state. */
    inDom?: boolean;
    /** Element or identifier excluded from auto-close logic. */
    ignore?: HTMLElement | string;
    /** CSS selector for elements ignored by auto-close triggers. */
    ignoreSelector?: string;
    /** Toggles transformation state by clicking the head element. */
    clickOpen?: boolean;
    /** Resets state when clicking outside; disabled while fullscreen open. */
    autoClose?: boolean;
    /** Enables transition animations for state changes. */
    animationShow?: boolean;
    /** Shows a close button while fullscreen open. */
    closeButton?: boolean;
    /** Icon for the close button. */
    iconClose?: string;
    /** HTML tag for the body element. */
    tagBody?: string;
    /** ARIA role for the head element. */
    roleHead?: RoleType;
    /** ARIA role for the body element. */
    roleBody?: RoleType;
    /** Exposes the head element as a heading of this level for assistive tech. */
    headingLevel?: MotionTransformHeadingLevel;
};
export type MotionTransformProps = MotionTransformPropsBasic & MotionTransformPropsToken;
/** Default values for MotionTransform properties. @keywords motion transform defaults */
export declare const defaultsMotionTransform: {
    animationHeadPosition: string;
    clickOpen: boolean;
    autoClose: boolean;
    animationShow: boolean;
    tagBody: string;
    iconClose: string;
};