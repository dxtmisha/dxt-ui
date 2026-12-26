// md5:8e91df50841251576455930f499a1e27 true
/** Checks whether a value is `null` or `undefined`. @keywords isNull null undefined check type guard */
export declare function isNull<T = Undefined>(value?: T): value is Extract<Undefined, T | undefined>;