// md5:2ab29ebd68a529bdb4fb32321c132dd7 true
/**
 * Static utility class for storing and retrieving application-wide global data. @keywords global data store static utility
 */
export declare class Global {
    /**
     * Returns the value by name, or `defaultValue` when the key is missing or `undefined`. @keywords get value lookup default fallback
     */
    static get<R = unknown>(name: string): R | undefined;
    static get<R = unknown, D = R>(name: string, defaultValue: D): [D] extends [undefined] ? R | undefined : unknown extends R ? D : R;
    /**
     * Stores the first non-empty set of own, safe properties. @keywords add store set global data
     */
    static add(data: Record<string, unknown>): void;
}