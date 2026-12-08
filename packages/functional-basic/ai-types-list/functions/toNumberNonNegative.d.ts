// md5:2285c11d8dcfa29572d50b4b6e38faca true
/**
 * Converts a value to a non-negative finite number (`>= 0`), or returns `defaultValue` (`0`) if invalid or negative.
 * @keywords to number, non-negative, parse number, positive number, sanitize number
 * @example
 * toNumberNonNegative(15) // 15
 * toNumberNonNegative(0) // 0
 * toNumberNonNegative('0') // 0
 * toNumberNonNegative(-5, 640) // 640
 * toNumberNonNegative('invalid', 640) // 640
 */
export declare function toNumberNonNegative(value?: unknown, defaultValue?: number): number;