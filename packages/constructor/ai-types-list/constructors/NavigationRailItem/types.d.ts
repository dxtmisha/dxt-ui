// md5:9aa75281c18e3a3f0c595b06c02fc619 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type NavigationRailItemComponents = IconComponentInclude & BadgeComponentInclude & ProgressComponentInclude & RippleComponentInclude;
export type NavigationRailItemEmits = EventClickEmits;
export interface NavigationRailItemExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {}
export interface NavigationRailItemSlots extends LabelSlots {
    /** Slot for the leading element */
    leading?(props: any): any;
    /** Slot for the list item body */
    body?(props: any): any;
}
export type NavigationRailItemClasses = {
    /** Main component class */
    main: ConstrClass;
    label: string;
    context: string;
    contextLine: string;
    badge: string;
};