// md5:da1f23bfd7ba9d48b652651023240cb4 true
/** Manages and formats time zone offsets in minutes using getTimezoneOffset() semantics (negative east of UTC, positive west) @keywords timezone, offset, utc, iso8601, geo */
export declare class GeoTimezone {
    /** Initializes the time zone offset in minutes @keywords init, timezone, offset */
    constructor(timezone?: number);
    /** Returns the current time zone offset in minutes @keywords get, timezone, offset */
    get(): number;
    /** Updates the time zone offset in minutes @keywords set, update, timezone, offset */
    set(timezone: number): this;
    /** Returns the time zone offset as an ISO 8601 string (e.g., '+03:00'), or empty if configuredOnly and unset @keywords format, iso8601, timezone, offset, string */
    getFormat(configuredOnly?: boolean): string;
}