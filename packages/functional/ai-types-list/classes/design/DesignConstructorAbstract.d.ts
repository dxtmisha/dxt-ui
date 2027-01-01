// md5:324a9ea5aac393de6bf1ef317e34dc44 true
import { type VNode } from 'vue';
/** Abstract Vue rendering constructor for component setup, combining naming, root ref, connected components, attrs, slots, exposed data, and computed class/style composition. @keywords vue render constructor abstract design component classes styles */
export declare abstract class DesignConstructorAbstract<E extends Element = Element, COMP extends ConstrComponent = ConstrComponent, EMITS extends ConstrItem = ConstrItem, EXPOSE extends ConstrItem = ConstrItem, SLOTS extends ConstrItem = ConstrItem, CLASSES extends ConstrClasses = ConstrClasses, P extends ConstrItem = ConstrItem> {
    /** Initializes the abstract design constructor with name, props, and options. @keywords constructor init design */
    protected constructor(name: string, props: Readonly<P>, options?: ConstrOptions<COMP, EMITS, P> | undefined);
    /** Returns a new attributes object without class and style. @keywords attrs class style attributes */
    getAttrs(): ConstrItem;
    /** Returns sub-element class-map key and its computed class entry. @keywords key class sub-element */
    getKeyClass<K extends keyof CLASSES>(name: K & string): {
        key: K & string;
        class: CLASSES[K & string] | undefined;
    };
    /** Returns this constructor's DesignName instance. @keywords naming design name */
    getNaming(): DesignName;
    /** Combines initExpose data with root ref under elementHtml. @keywords expose element html root ref */
    expose(): ConstrExpose<E, EXPOSE>;
    /** Returns a render function delegating VNode tree construction to initRender. @keywords render vnode setup */
    render(): () => VNode | VNode[] | undefined;
}