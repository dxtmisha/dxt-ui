// md5:eea3bda9e4d5ffd985ffc2312a7c2158 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrItem, ConstrExpose } from '@dxtmisha/functional';
export type ComponentOutletComponents = {};
export type ComponentOutletEmits = {};
/** Exposed component properties and DOM element accessor @keywords expose, element, instance */
export interface ComponentOutletExpose<ElementType = Element> extends ConstrExpose<Element, object> {
    /** Returns the resolved component instance or DOM element @keywords getElement, element, ref, instance */
    getElement<T = ElementType>(): T | undefined;
}
/** Slots forwarded to the resolved component @keywords slots, outlet */
export interface ComponentOutletSlots {
    /** Default slot forwarded to the resolved component @keywords default, slot */
    default?(props: ConstrItem): VNode[];
    /** Named slots forwarded to the resolved component */
    [key: string]: ((props: ConstrItem) => VNode[]) | undefined;
}
export type ComponentOutletClasses = {
    /** Root element classes */
    main: ConstrClass;
};