// md5:f1ed9ca5f0d752fd162c293d1289baf6 true
/**
 * Rounds a number to the max decimal precision of reference values to eliminate IEEE-754 drift (normalizes `-0` to `0`, preserves non-finite values, SSR-safe).
 * @example roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
 * @keywords round, decimal, precision, floating-point, ieee754, arithmetic, ssr
 */
export declare function roundDecimal(value: number, ...referenceValues: readonly (number | undefined)[]): number;