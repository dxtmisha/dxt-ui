// md5:309824daaadaa6b297a6c93544d78172 true
import { type VNode } from 'vue';
/** Abstract Vue rendering constructor combining naming, element refs, attributes, slots, exposure, and class/style composition. @keywords vue, component, constructor, render, abstract */
export declare abstract class DesignConstructorAbstract<E extends Element = Element, COMP extends ConstrComponent = ConstrComponent, EMITS extends ConstrItem = ConstrItem, EXPOSE extends ConstrItem = ConstrItem, SLOTS extends ConstrItem = ConstrItem, CLASSES extends ConstrClasses = ConstrClasses, P extends ConstrItem = ConstrItem> {
    /** Returns component attributes excluding class and style. @keywords attrs, attributes, props */
    getAttrs(): ConstrItem;
    /** Returns a sub-element key and its current computed class mapping. @keywords class, classes, key, sub-element */
    getKeyClass<K extends keyof CLASSES>(name: K & string): {
        key: K & string;
        class: CLASSES[K & string] | undefined;
    };
    /** Returns the DesignName helper instance for this constructor. @keywords naming, bem, design, name */
    getNaming(): DesignName;
    /** Combines expose data with the root HTML element reference. @keywords expose, elementHtml, root, ref */
    expose(): ConstrExpose<E, EXPOSE>;
    /** Tracks slots, disables attribute inheritance, and returns the render delegate function. @keywords render, vnode, slots, inheritAttrs */
    render(): () => VNode | VNode[] | undefined;
}