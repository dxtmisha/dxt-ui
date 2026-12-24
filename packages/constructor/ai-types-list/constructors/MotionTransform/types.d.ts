// md5:2599af1fa35fc66bfe1dfac68c9e8b3a true
/** Components required for MotionTransform to work. @keywords MotionTransform components dependencies */
export type MotionTransformComponents = {
    /** Close button component. */
    button?: object;
};
/** Available MotionTransform events. @keywords MotionTransform events emits transform transformLite */
export type MotionTransformEmits = ModelEmitsOpen & {
    /** Fired when transformation completes. */
    transform: [
        event: Event | undefined,
        options: MotionTransformEmitOptions
    ];
    /** Lightweight transformation event. */
    transformLite: [
        options: MotionTransformEmitOptions
    ];
};
/** Available MotionTransform exposed API. @keywords MotionTransform expose open toggle show */
export interface MotionTransformExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns computed state indicating if component is shown or being prepared for display. @keywords isShow visible shown */
    isShow(): boolean;
    /** Returns visibility state. @keywords getOpen visible */
    getOpen(): boolean;
    /** Sets open state. @keywords setOpen visible */
    setOpen(open: boolean): void;
    /** Transitions to opening state. @keywords toOpen show */
    toOpen(): void;
    /** Transitions to closing state. @keywords toClose hide */
    toClose(): void;
    /** Toggles open state. @keywords toggle */
    toggle(): void;
}
/** Available MotionTransform slots. @keywords MotionTransform slots head body */
export interface MotionTransformSlots {
    /** Head slot for controls. */
    head?(props: MotionTransformControlItem): any;
    /** Body slot for content. */
    body?(props: MotionTransformControlItem): any;
}
/** CSS class names for MotionTransform. @keywords MotionTransform classes styling */
export type MotionTransformClasses = {
    /** Main class. */
    main: ConstrClass;
    context: string;
    head: string;
    body: string;
    backdrop: string;
    scrim: string;
    clickNone: string;
    close: string;
};