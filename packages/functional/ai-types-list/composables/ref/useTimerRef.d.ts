// md5:3647ba8a1dc96ad07ddca3c8cf420efd true
import { type ComputedRef } from 'vue';
/** Configuration options for the reactive countdown timer. @keywords useTimerRef options configuration interval hasHour onFinish timer */
export interface UseTimerRefOptions {
    /** Tick interval in milliseconds (default: 1000). @keywords interval tick frequency ms */
    interval?: number;
    /** Force `HH:MM:SS` format output. @keywords hasHour format hours */
    hasHour?: boolean;
    /** Callback invoked when the countdown reaches zero. @keywords onFinish callback complete finish */
    onFinish?: () => void;
}
/** Return contract of the reactive countdown timer. @keywords useTimerRef return contract remaining seconds format isActive start stop */
export interface UseTimerRefReturn {
    /** Remaining time in milliseconds. @keywords remaining milliseconds time */
    remaining: ComputedRef<number>;
    /** Remaining whole seconds, rounded up. @keywords seconds remaining rounded */
    seconds: ComputedRef<number>;
    /** Formatted remaining time (`MM:SS` or `HH:MM:SS`); empty when inactive. @keywords format time string display */
    format: ComputedRef<string>;
    /** Whether the countdown is currently running. @keywords isActive active running state */
    isActive: ComputedRef<boolean>;
    /** Starts or restarts the countdown for the given delay in milliseconds. @keywords start restart countdown timer */
    start(delay: number): void;
    /** Stops the countdown and clears remaining time. @keywords stop reset clear */
    stop(): void;
}
/** Reactive countdown timer composable backed by `secondToTime`, with automatic cleanup on scope dispose. @keywords useTimerRef countdown timer composable reactive */
export declare function useTimerRef(options?: UseTimerRefOptions): UseTimerRefReturn;