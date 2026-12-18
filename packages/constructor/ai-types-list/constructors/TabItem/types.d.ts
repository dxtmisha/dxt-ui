// md5:0596942b35285437ea1c840a798ce6e3 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TabItemComponents = IconComponentInclude & BadgeComponentInclude & ProgressComponentInclude & RippleComponentInclude;
export type TabItemEmits = EventClickEmits;
export interface TabItemExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {
}
export interface TabItemSlots extends LabelSlots {
}
export type TabItemClasses = {
    main: ConstrClass;
    label: string;
    icon: string;
    badge: string;
    loading: string;
};