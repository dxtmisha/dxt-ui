// md5:eb2c66530255fd8f8705b627c5372e64 true
/** Checks whether an input event represents browser autofill. @keywords autofill, input event, browser autofill, form detection, insertReplacementText */
export declare function isAutofillEvent<E extends Element = HTMLElement>(event?: Event | null, elementSelectors?: ElementOrString<E> | null): boolean;