// md5:50dd7c79b9f318d188c95ff097cd12a5 true
import type { ConstrClass } from '@dxtmisha/functional';

/** Connected component dependencies for navigation rail. @keywords components, dependencies */
export type NavigationRailComponents = NavigationItemComponentInclude & NavigationRailItemComponentInclude & ListMenuComponentInclude;

/** Available navigation rail events. @keywords events, emits */
export type NavigationRailEmits = EventClickEmits & {
    /** Triggered to close the list. @keywords close, event */
    close: [];
};

export interface NavigationRailExpose extends ListExpose {}

export type NavigationRailSlots = ListSlots;

/** Subclass style class names for navigation rail elements. @keywords classes, styling */
export type NavigationRailClasses = {
    main: ConstrClass;
    space: string;
    line: string;
    html: string;
    management: string;
    menu: string;
};