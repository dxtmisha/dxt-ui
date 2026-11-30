// md5:a89e431c42c16c2629f9abb4f8b15788 true
export type Undefined = undefined | null;
/** Empty or falsy representation values. @keywords empty, falsy, nullish */
export type EmptyValue = Undefined | 0 | false | '' | 'undefined' | 'null' | '0' | 'false' | '[]';
export type NumberOrString = number | string;
export type NumberOrStringOrBoolean = number | string | boolean;
export type NumberOrStringOrDate = NumberOrString | Date;
export type NormalOrArray<T = NumberOrString> = T | T[];
export type NormalOrPromise<T> = T | Promise<T>;
export type ObjectItem<T = any> = Record<string, T>;
export type ObjectOrArray<T = any> = T[] | ObjectItem<T>;
/** Extracts the element type from an array or returns the type as-is. @keywords array, unwrap, element */
export type ArrayToItem<T> = T extends any[] ? T[number] : T;
export type FunctionOr<T = any> = T | FunctionReturn<T>;
export type FunctionReturn<R = any> = () => R;
export type FunctionVoid = () => void;
export type FunctionArgs<T, R> = (...args: T[]) => R;
export type FunctionAnyType<T = any, R = any> = (...args: T[]) => R;
export type ItemList<T = any> = Record<string, T>;
export type Item<V> = {
  index: string;
  value: V;
};
export type ItemValue<V> = {
  label: string;
  value: V;
};
export type ItemName<V> = {
  name: string | number;
  value: V;
};
/** Text direction values (`ltr` / `rtl`). @keywords direction, text, ltr, rtl, bidi */
export declare enum ElementDirection {
  ltr = "ltr",
  rtl = "rtl"
}
export type ElementOrWindow = HTMLElement | SVGElement | Element | Window;
/** Resolves ElementOrWindow to an Element, mapping Window to HTMLElement. @keywords element, dom, window */
export type ElementResolved<E extends ElementOrWindow = HTMLElement> = E extends Window ? HTMLElement : Exclude<E, Window>;
export type ElementOrString<E extends ElementOrWindow> = E | string;
export type EventOptions = AddEventListenerOptions | boolean | undefined;
/** Event listener callback with optional custom detail payload. @keywords event, listener, detail */
export type EventListenerDetail<O extends Event, D extends Record<string, any>> = (event: O, detail?: D) => void;
/** Tracks active event listeners and observers. @keywords event, listener, observer, activity */
export type EventActivityItem<E extends ElementOrWindow> = {
  element: E | undefined;
  type: string;
  listener?: (event: any | Event) => void;
  observer?: ResizeObserver;
};
/** 2D coordinate representation. @keywords coordinate, point, 2d, position */
export type ImageCoordinator = {
  x: number;
  y: number;
};