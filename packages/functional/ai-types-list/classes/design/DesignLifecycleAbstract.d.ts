// md5:b8f91cf4599f0b6916f602d8b058b1f8 true
import { type ElementOrWindow, type EventItem } from '@dxtmisha/functional-basic';
import type { EffectScope } from 'vue';
/** Registered lazy event entry. @keywords lifecycle, event, lazy */
export interface DesignLifecycleEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>> {
    callback: () => EventItem<E, O, D>;
    item?: EventItem<E, O, D>;
}
/** Abstract base class for dependencies with synchronous Vue lifecycle callbacks, scope binding, watchers, animation frames, and event cleanup. @keywords lifecycle, abstract, scope, watcher, animation, event, cleanup */
export declare abstract class DesignLifecycleAbstract {
    /** Optional synchronous mount callback receiving the active Vue effect scope. @keywords mounted, lifecycle, scope */
    readonly onMounted?: (scope?: EffectScope) => void;
    /** Optional synchronous unmount cleanup callback receiving the Vue effect scope. @keywords unmounted, lifecycle, cleanup, scope */
    readonly onUnmounted?: (scope?: EffectScope) => void;
    /** Sets the Vue effect scope associated with this instance. @keywords scope, setScope, effect */
    setScope(scope?: EffectScope): this;
    /** Stops and clears all registered watchers, animation frames, and event instances on unmount. @keywords stop, cleanup, unmount, reset */
    stopAll(): this;
    /** Cancels and clears all registered animation frames on unmount. @keywords animation, frame, stop, cancel */
    stopAnimationFrame(): this;
    /** Stops and clears all registered event instances on unmount. @keywords event, stop, clear, unmount */
    stopEventAll(): this;
    /** Stops registered event instances by identifiers without removing them from the map, or stops all instantiated events if omitted. @keywords event, stop, pause */
    stopEventItem(...names: string[]): this;
    /** Stops and clears all registered watchers on unmount. @keywords watch, watcher, stop, clear */
    stopWatch(): this;
}