// md5:fbe62f0855a207955ca977c708c3ee72 true
type MotionTransformPropsToken = {
    section?: boolean;
    animationHeadPosition?: 'top' | 'toBottom';
    adaptive?: 'planeAlways';
};
/** Basic properties of the MotionTransform component. @keywords MotionTransform props basic */
export type MotionTransformPropsBasic = AriaByPropsInclude & ModelPropsOpen & TextClosePropsInclude & {
    /** Current transformation state (v-model:open). @keywords open state v-model */
    open?: boolean;
    /** If true, renders body content in DOM regardless of open state. @keywords inDom DOM render */
    inDom?: boolean;
    /** Element or identifier excluded from auto-close logic. @keywords ignore autoClose exclude */
    ignore?: HTMLElement | string;
    /** CSS selector for elements ignored by auto-close triggers. @keywords ignoreSelector autoClose CSS */
    ignoreSelector?: string;
    /** Enables toggling state by clicking the head element. @keywords clickOpen toggle head */
    clickOpen?: boolean;
    /** Resets state on outside click; not applied in fullscreen. @keywords autoClose outside click fullscreen */
    autoClose?: boolean;
    /** Enables transition animations for state changes. @keywords animationShow transition animation */
    animationShow?: boolean;
    /** Shows close button in fullscreen. @keywords closeButton fullscreen */
    closeButton?: boolean;
    /** Icon for the close button. @keywords iconClose close icon */
    iconClose?: string;
    /** HTML tag for the body element. @keywords tagBody HTML tag body */
    tagBody?: string;
    /** Heading level for head element for assistive technologies. @keywords headingLevel accessibility heading */
    headingLevel?: MotionTransformHeadingLevel;
};
export type MotionTransformProps = MotionTransformPropsBasic & MotionTransformPropsToken;
/** Default values for MotionTransform properties. @keywords defaults MotionTransform */
export declare const defaultsMotionTransform: {
    animationHeadPosition: string;
    clickOpen: boolean;
    autoClose: boolean;
    animationShow: boolean;
    tagBody: string;
    iconClose: string;
};