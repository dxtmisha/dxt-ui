// md5:711957fee47da5c1b899200f64d63203 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type DescriptionsComponents = IconComponentInclude;
/** Event map for descriptions component. @keywords descriptions emits events copy */
export type DescriptionsEmits = {
    /** Emitted when a copyable item value is copied. @keywords copy value */
    copy: [value: string, item: DescriptionsItem];
};
/** Public API surface exposed by descriptions component. @keywords descriptions expose api */
export interface DescriptionsExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Slot map for descriptions component. @keywords descriptions slots */
export interface DescriptionsSlots {
    /** Default slot appended below the list. @keywords default slot */
    default?(): any;
    /** Header label slot. @keywords label header slot */
    label?(): any;
    /** Header description slot. @keywords description header slot */
    description?(): any;
    /** Extra content in the header end area. @keywords extra header */
    extra?(): any;
    /** Custom full item slot. @keywords item slot */
    item?(props: DescriptionsSlotData): any;
    /** Custom item label slot. @keywords itemLabel label slot */
    itemLabel?(props: DescriptionsSlotData): any;
    /** Custom item value slot. @keywords itemValue value slot */
    itemValue?(props: DescriptionsSlotData): any;
}
/** CSS class map for descriptions component. @keywords descriptions classes css */
export type DescriptionsClasses = {
    /** Root element classes. @keywords main root classes */
    main: ConstrClass;
    header: string;
    heading: string;
    label: string;
    description: string;
    extra: string;
    list: string;
    item: string;
    term: string;
    leader: string;
    detail: string;
    value: string;
    copy: string;
};