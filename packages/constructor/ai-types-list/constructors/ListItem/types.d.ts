// md5:988175b031e136224ab5274b78086da4 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected child components configuration for a list item @keywords list, item, components */
export type ListItemComponents = IconComponentInclude & BadgeComponentInclude & ProgressComponentInclude & RippleComponentInclude & {
    checkbox?: object;
    radio?: object;
};
export type ListItemEmits = EventClickEmits;
export interface ListItemExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {}
/** Available slots for a list item @keywords list, item, slots */
export interface ListItemSlots extends LabelHighlightSlots, DescriptionSlots, PrefixSlots, CaptionSlots, SuffixSlots {
    /** Slot for the leading element @keywords leading, slot */
    leading?(props: any): any;
    /** Slot for the trailing element @keywords trailing, slot */
    trailing?(props: any): any;
    /** Slot for the list item body @keywords body, slot */
    body?(props: any): any;
}
export type ListItemClasses = {
    main: ConstrClass;
    body: string;
    context: string;
    label: string;
    highlight: string;
    prefix: string;
    caption: string;
    description: string;
    icon: string;
    trailing: string;
    control: string;
    badge: string;
};