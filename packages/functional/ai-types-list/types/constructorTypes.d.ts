// md5:718ce5790191cb23be499937e3d4d3a0 true
import type { Ref, PropType, ComputedRef } from 'vue';
import type { Undefined } from '@dxtmisha/functional-basic';
/** Optional constructor map keyed by dependency name @keywords constructors, dependency */
export type ConstrConstructors<T extends object> = Partial<Record<keyof T & string, new (...parameters: never[]) => unknown>>;
export type ConstrParameters<T extends ConstrConstructors<T>, K extends keyof T & string> = ConstructorParameters<NonNullable<T[K]>>;
export type ConstrInstance<T extends ConstrConstructors<T>, K extends keyof T & string> = InstanceType<NonNullable<T[K]>>;
export type ConstrConstructor<T extends ConstrConstructors<T>, K extends keyof T & string> = new (...parameters: ConstrParameters<T, K>) => ConstrInstance<T, K>;
/** Configuration for a lazy-instantiated named dependency @keywords lazy, dependency, factory */
export type ConstrItemsItem<T extends ConstrConstructors<T>, K extends keyof T & string> = {
    item?: T[K];
    /** Lazy instantiation condition */
    conditions?: () => boolean;
    /** Guard controlling whether the instance can be created */
    canCreate?: boolean | (() => boolean);
    /** Factory returning constructor arguments */
    parameters?: () => ConstrParameters<T, K>;
};
/** Map of constructor configurations keyed by dependency name @keywords dependencies, constructors */
export type ConstrItems<T extends ConstrConstructors<T>> = {
    [K in keyof T & string]-?: ConstrItemsItem<T, K>;
};
export type ConstrItem = Record<string, any>;
export type ConstrValue<T = any> = {
    value?: T;
};
export type ConstrComponent = Record<string, any>;
/** Component prop modifications supporting reactive refs or plain values @keywords props, reactive, ref */
export type ConstrComponentMod<P extends ConstrItem> = ConstrItem | {
    [K in keyof P]?: RefOrNormal<P[K]>;
};
/** Component exposed API extended with root HTML element ref @keywords expose, elementHtml */
export type ConstrExpose<E extends Element, EXPOSE extends ConstrItem> = EXPOSE & {
    elementHtml?: ComputedRef<E | undefined>;
};
/** Converts a union type into an intersection type @keywords union, intersection */
export type UnionToIntersection<U> = (U extends unknown ? (value: U) => void : never) extends (value: infer I) => void ? I : never;
export type ConstrEmitItem<T extends ConstrItem> = T[keyof T];
/** Typed Vue emit function signature intersected from an event map @keywords emit, events */
export type ConstrEmit<T extends ConstrItem = ConstrItem> = UnionToIntersection<ConstrEmitItem<{
    [K in keyof T]: (event: K, ...args: T[K]) => void;
}>>;
export type ConstrClassObject = Record<string, boolean | undefined>;
export type ConstrClassValue = string | ConstrClassObject | Undefined;
/** CSS class definition supporting strings, objects, and up to 2 nested array levels @keywords class, css */
export type ConstrClass = string | ConstrClassObject | (ConstrClassValue | ConstrClassValue[])[];
export type ConstrClassList = Record<string, ConstrClass>;
/** Component class map with a required main class @keywords classes, main */
export type ConstrClasses = {
    main: ConstrClass;
} & ConstrClassList;
export type ConstrStylesItem = string | number | null | Undefined;
export type ConstrStylesObject = Record<string, ConstrStylesItem>;
/** CSS style definition supporting objects and up to 2 nested array levels @keywords style, css */
export type ConstrStyles = ConstrStylesObject | (ConstrStylesObject | ConstrStylesObject[])[];
/** Component constructor options for subcomponents, emits, classes, and styles @keywords options, component */
export type ConstrOptions<COMP extends ConstrComponent, EMITS extends ConstrItem, P extends ConstrItem> = {
    components?: COMP;
    compMod?: ConstrComponentMod<P>;
    emits?: ConstrEmit<EMITS>;
    classes?: RefType<ConstrClasses>;
    styles?: RefType<ConstrStyles>;
};
/** Component setup context containing element ref, reactive classes, and styles @keywords setup, component */
export type ConstrSetup<E extends Element, CLASSES extends ConstrClasses, SETUP extends ConstrItem> = {
    name: string;
    element: Ref<E | undefined>;
    classes: RefType<CLASSES>;
    styles: RefType<ConstrStyles>;
} & SETUP;
export type ConstrRegistration = {
    flag?: boolean;
    translate?: Record<string, string>;
};
/** Component attribute binding type with key, class, and style support @keywords bind, attrs, props */
export type ConstrBind<T = ConstrItem> = T & Record<string, any> & {
    key?: string;
    class?: ConstrClass;
    style?: ConstrStyles;
};
/** Vue prop option configuration @keywords prop, options */
export type ConstrPropItemOptions<T = any> = {
    type?: PropType<T>;
    required?: boolean;
    default?: any;
    /** Custom prop validator @keywords validator */
    validator?(value: any, props: any): boolean;
};
export type ConstrPropItem<T = any> = ConstrPropItemOptions<T> | PropType<T>;
/** Mapped Vue component prop definitions @keywords props, vue */
export type ConstrProps<P = Record<string, any>> = {
    [K in keyof P]: ConstrPropItem<P[K]>;
};
export type ConstrHrefProps = {
    href?: string;
};