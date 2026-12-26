// md5:5c89f4258aaa7e9e325acc8682934c17 true
/**
 * Components required for navigation rail operation.
 * @keywords navigation rail, components, dependencies
 */
export type NavigationRailComponents = NavigationItemComponentInclude & NavigationRailItemComponentInclude & ListMenuComponentInclude;
/**
 * Available events emitted by navigation rail.
 * @keywords navigation rail, events, emits, click, close
 */
export type NavigationRailEmits = EventClickEmits & {
    /** Emitted when the list closes. @keywords close event */
    close: [];
};
export interface NavigationRailExpose extends ListExpose {
}
export type NavigationRailSlots = ListSlots;
/**
 * CSS classes controlling navigation rail sub-elements.
 * @keywords navigation rail, classes, styles, subclasses
 */
export type NavigationRailClasses = {
    main: ConstrClass;
    space: string;
    line: string;
    subtitle: string;
    html: string;
    management: string;
    menu: string;
};