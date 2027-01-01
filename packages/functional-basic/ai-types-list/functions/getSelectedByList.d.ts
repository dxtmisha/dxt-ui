// md5:4a4becbc75dd74c97e947812cf7eb5d2 true
/** Extracts one candidate value (first element if array) and returns it when present in the allowed list, else `undefined`. @keywords getSelectedByList selected value allowed list candidate lookup */
export declare function getSelectedByList<T>(value: unknown, list: readonly T[]): T | undefined;