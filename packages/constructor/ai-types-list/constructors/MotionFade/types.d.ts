// md5:f29a5ffaa93db529ab4e540f1cc4a22b true
export type MotionFadeComponents = {};
/** Animation events: selected slide payload for start/end @keywords motion fade emits events start end */
export type MotionFadeEmits = ModelEmitsSelected<MotionFadeSelectedValue> & {
    /** Fires at animation start @keywords motion fade start event */
    start: [selected: MotionFadeSelectedValue];
    /** Fires at animation end @keywords motion fade end event */
    end: [selected: MotionFadeSelectedValue];
};
/** Public API for slide navigation and element control @keywords motion fade expose navigation api */
export interface MotionFadeExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Navigates to the previous slide @keywords back previous slide */
    back(): void;
    /** Navigates to the next slide @keywords next slide */
    next(): void;
    /** Navigates to the specified slide @keywords go to slide selected */
    to(selected: MotionFadeSelectedValue): void;
}
export type MotionFadeSlots = {
    [K in string]?: (props: any) => any;
};
export type MotionFadeClasses = {
    main: ConstrClass;
    slide: string;
};