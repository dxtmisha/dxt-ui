// md5:3cc592590d4768b32f3b79062bc95c66 true
export declare const propsValues: {
    size: string[];
    palette: string[];
};
/** @keywords Dummy props values size palette */
type PropsToken = {
    size?: 'x' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Dummy component props combining base configuration with size and palette tokens @keywords Dummy props size palette */
export type DummyProps = DummyPropsBasic & PropsToken;
/** Default property values for the Dummy component @keywords Dummy defaults */
export declare const defaults: Record<never, never>;
export {};


Wait — I need to give JSDoc to `propsValues` and `PropsToken` (it's a type, so can have optional concise JSDoc, but empty description is bad). Actually instruction: "TYPES, INTERFACES & ENUMS: Delete JSDoc for simple/obvious types; add or keep concise JSDoc for complex types." PropsToken is a simple union type, so no JSDoc needed. Let me clean that.

Also, the JSDoc block should not have an empty description. My `/** @keywords ... */` has no description - that's invalid. Remove JSDoc for PropsToken entirely.

Also `propsValues` needs JSDoc. Let me redo.


/** @keywords Dummy props values size palette */

No, needs description.


/** Available size and palette option values for the Dummy component @keywords Dummy propsValues size palette */
export declare const propsValues: {
    size: string[];
    palette: string[];
};
type PropsToken = { ... };
/** Dummy component props combining base configuration with size and palette tokens @keywords Dummy props size palette */
export type DummyProps = DummyPropsBasic & PropsToken;
/** Default property values for the Dummy component @keywords Dummy defaults */
export declare const defaults: Record<never, never>;
export {};


Good.
/** Available size and palette option values for the Dummy component @keywords Dummy propsValues size palette */
export declare const propsValues: {
    size: string[];
    palette: string[];
};
type PropsToken = {
    size?: 'x' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Dummy component props combining base configuration with size and palette tokens @keywords Dummy props size palette */
export type DummyProps = DummyPropsBasic & PropsToken;
/** Default property values for the Dummy component @keywords Dummy defaults */
export declare const defaults: Record<never, never>;
export {};