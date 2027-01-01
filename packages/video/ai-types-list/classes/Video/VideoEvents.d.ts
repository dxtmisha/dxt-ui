// md5:0f59cf216a29859703662bbef25c3ea0 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Typed event emitter for video player lifecycle and playback events; isolates listener exceptions and routes them via `ErrorCenter`. @keywords video events emitter listener error isolation */
export declare class VideoEvents {
    /** Creates an event emitter with optional centralized error reporting. @keywords constructor init error center */
    constructor(errorCenter?: ErrorCenterInstance);
    /** Checks whether at least one listener is registered for an event. @keywords has listener registered check */
    has(eventName: VideoEventName): boolean;
    /** Gets the listener count for a specific event or across all events. @keywords count listeners total */
    getCount(eventName?: VideoEventName): number;
    /** Removes all listeners for a specific event or across all events. @keywords clear remove listeners reset */
    clear(eventName?: VideoEventName): this;
    /** Emits an event to all registered listeners while isolating thrown errors. @keywords emit dispatch trigger event isolated errors */
    emit<TName extends VideoEventName>(eventName: TName, payload: VideoEventMap[TName]): this;
    /** Unsubscribes a listener, including active `once()` wrappers, from an event. @keywords off unsubscribe remove listener */
    off<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): this;
    /** Subscribes a listener to an event and returns an unsubscribe function. @keywords on subscribe listen event */
    on<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void;
    /** Subscribes a one-time listener and returns an unsubscribe function. @keywords once subscribe single listener */
    once<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void;
}