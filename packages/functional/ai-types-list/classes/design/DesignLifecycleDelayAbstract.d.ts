// md5:a8e250f9d8186499842b63d9f3304e2c true
/** Abstract lifecycle class managing named delay timeouts in a map with automatic cleanup @keywords lifecycle, timeout, delay, timer */
export declare abstract class DesignLifecycleDelayAbstract<Name = string> extends DesignLifecycleAbstract {
    /** Stops and clears all watchers, animation frames, events, and pending delay timeouts @keywords stop, clear, cleanup, unmount */
    stopAll(): this;
    /** Stops and removes active timeouts by identifier, defaulting to 'default' when omitted @keywords stop, cancel, timeout, timer */
    stopTimeout(...names: (Name | 'default')[]): this;
    /** Stops and clears all active timeout timers @keywords stopAll, clear, timeouts, cleanup */
    stopTimeoutAll(): this;
}