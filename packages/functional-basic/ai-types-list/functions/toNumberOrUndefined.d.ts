// md5:7aa9126a435b5a83f98de5b5723d5142 true
/**
 * Converts a value to a finite number or returns `undefined` if empty or non-numeric, distinguishing `0` from `undefined` (ideal for optional `min`/`max` bounds). SSR-safe.
 * @example
 * toNumberOrUndefined(0) // 0
 * toNumberOrUndefined('0') // 0
 * toNumberOrUndefined('1 234,56') // 1234.56
 * toNumberOrUndefined('') // undefined
 * toNumberOrUndefined('   ') // undefined
 * toNumberOrUndefined('abc') // undefined
 * toNumberOrUndefined(NaN) // undefined
 * @keywords number, convert, parse, finite, undefined, optional, min, max, ssr
 */
export declare function toNumberOrUndefined(value?: unknown): number | undefined;