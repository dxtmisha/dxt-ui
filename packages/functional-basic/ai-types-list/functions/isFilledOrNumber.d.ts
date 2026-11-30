// md5:ef845aacf4f43ed8b78f7e45072b4d73 true
/** Checks if a value is filled or a valid number, including 0 and '0'. @keywords isFilled, number, check, validation, empty */
export declare function isFilledOrNumber<T>(value?: T): value is Exclude<T, Exclude<EmptyValue, 0 | '0'>>;