// md5:ea95ae0fc3ad4ee4a2e48f867aea1298 true
import type { ConstrClass } from '@dxtmisha/functional';
export type NavigationRailItemComponents = IconComponentInclude & BadgeComponentInclude & ProgressComponentInclude & RippleComponentInclude;
export type NavigationRailItemEmits = EventClickEmits;
export interface NavigationRailItemExpose extends EventClickExpose {}
export interface NavigationRailItemSlots extends LabelSlots {
  /** Leading element slot. @keywords leading, icon, slot */
  leading?(props: any): any;
  /** Main body content slot. @keywords body, content, slot */
  body?(props: any): any;
}
export type NavigationRailItemClasses = {
  /** Main component class. @keywords main, class */
  main: ConstrClass;
  label: string;
  context: string;
  contextLine: string;
  badge: string;
};