// md5:0c1b44c23dded6d3ed93499254569283 true
export type ComponentOutletComponents = {};
export type ComponentOutletEmits = {};
/** Exposed API for a component outlet. @keywords component outlet expose API */
export interface ComponentOutletExpose<ElementType = Element> extends ConstrExpose<Element, object> {
    /** Returns the resolved component instance or DOM element. @keywords resolve component instance DOM element getElement */
    getElement<T = ElementType>(): T | undefined;
}
/** Slots forwarded to the resolved component. @keywords component outlet slots default named */
export interface ComponentOutletSlots {
    /** Default slot forwarded to the resolved component. @keywords default slot */
    default?(props: ConstrItem): any;
    /** Named slots forwarded to the resolved component. @keywords named slots */
    [key: string]: ((props: ConstrItem) => any) | undefined;
}
/** CSS classes for the component outlet. @keywords component outlet classes main */
export type ComponentOutletClasses = {
    /** Root element classes. @keywords root classes */
    main: ConstrClass;
};