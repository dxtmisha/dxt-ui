// md5:b7fc1a418cf1abf94035bce53dd73ea4 true
/** Sets, updates, or removes a specific dataset (data-*) entry on an element, skipping writes if unchanged. @keywords dataset, data attribute, dom, element */
export declare function setElementItemDataset<E extends ElementOrWindow = HTMLElement>(element?: ElementOrString<E> | null, key?: string | null, value?: unknown): void;