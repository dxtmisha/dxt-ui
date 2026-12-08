// md5:f1f38fbd9b83a2edb5440e29213c3373 true
import { type VNode } from 'vue';
/** Abstract Vue rendering constructor managing naming, element ref, attributes, slots, exposure, and styles. @keywords vue, constructor, render, abstract, setup */
export declare abstract class DesignConstructorAbstract<E extends Element = Element, COMP extends ConstrComponent = ConstrComponent, EMITS extends ConstrItem = ConstrItem, EXPOSE extends ConstrItem = ConstrItem, SLOTS extends ConstrItem = ConstrItem, CLASSES extends ConstrClasses = ConstrClasses, P extends ConstrItem = ConstrItem> {
    /** Initializes the design constructor with component name, props, and options. @keywords constructor, init, setup */
    protected constructor(name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> | undefined);
    /** Returns component attributes excluding class and style. @keywords attrs, attributes */
    getAttrs(): ConstrItem;
    /** Returns a sub-element key and its current computed class entry. @keywords key, class, style */
    getKeyClass<K extends keyof CLASSES>(name: K & string): {
        key: K & string;
        class: CLASSES[K & string] | undefined;
    };
    /** Returns the DesignName instance for component naming. @keywords naming, design-name */
    getNaming(): DesignName;
    /** Combines exposed component data with the root element ref. @keywords expose, ref, elementHtml */
    expose(): ConstrExpose<E, EXPOSE>;
    /** Returns a render function producing the component VNode tree. @keywords render, vnode, vue */
    render(): () => VNode | VNode[] | undefined;
}