// md5:75211d994afb2af5de6b3fca37213b14 true
/** Clamps and normalizes a limit parameter to a positive integer within `[1, maxLimit]`. @keywords clamp limit pagination sanitize integer bounds */
export declare function toLimit(limit?: number, defaultLimit?: number, maxLimit?: number): number;