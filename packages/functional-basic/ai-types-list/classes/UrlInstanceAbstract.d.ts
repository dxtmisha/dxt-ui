// md5:5c41c5c67004cc32a7678f8a8f0a53c9 true
/** Base abstract class for managing URL-based state (Hash, Query). @keywords url state hash query abstract */
export declare abstract class UrlInstanceAbstract {
    /** Retrieves stored state value by name with optional default fallback. @keywords url get state read default */
    get<T>(name: string, defaultValue?: T | (() => T)): T;
    /** Updates state value by name using a direct value or updater function. @keywords url set state update write */
    set<T>(name: string, callback: T | (() => T)): this;
    /** Registers a change listener callback for a named state variable. @keywords url watch subscribe listener event */
    addWatch<T>(name: string, callback: (value: T) => void): this;
    /** Removes a previously registered change listener for a named state variable. @keywords url unwatch unsubscribe listener event */
    removeWatch<T>(name: string, callback: (value: T) => void): this;
    /** Destroys the instance and clears timers and listeners. @keywords url destroy cleanup dispose listeners */
    destroy(): this;
    /** Initializes on first call, then refreshes state data from the URL. @keywords url reload refresh init sync */
    reload(): this;
}