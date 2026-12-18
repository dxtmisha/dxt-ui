// md5:9d47fb5ac1429a15357a93d9149b899f true
export type LoadingDetail = {
    loading: boolean;
};
/** Event registration entry for tracking loading state @keywords loading, event, registration */
export type LoadingRegistrationItem = {
    item: EventItem<Window, CustomEvent, LoadingDetail>;
    listener: EventListenerDetail<CustomEvent, LoadingDetail>;
    element?: ElementOrString<HTMLElement> | null;
};
/** Manages global or custom-scoped loading state via events @keywords loading, loader, global */
export declare class LoadingInstance {
    /** Initializes a loading instance with a unique event name or defaults to `ui-loading` @keywords constructor, eventName, init */
    constructor(eventName?: string);
    /** Gets the current numeric loading value @keywords get, value, count */
    get(): number;
    /** Checks if the loader is currently active @keywords is, active, status */
    is(): boolean;
    /** Shows the loader @keywords show, start, display */
    show(): void;
    /** Hides the loader @keywords hide, stop, close */
    hide(): void;
    /** Registers a listener for loading state change events @keywords registrationEvent, subscribe, listener */
    registrationEvent(listener: EventListenerDetail<CustomEvent, LoadingDetail>, element?: ElementOrString<HTMLElement> | null): void;
    /** Unregisters a listener for loading state change events @keywords unregistrationEvent, unsubscribe, listener */
    unregistrationEvent(listener: EventListenerDetail<CustomEvent, LoadingDetail>, element?: ElementOrString<HTMLElement> | null): void;
}