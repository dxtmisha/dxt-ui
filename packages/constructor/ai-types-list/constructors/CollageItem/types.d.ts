// md5:030bcc1035a15310eb9d8798239c1cbf true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CollageItemComponents = ImageComponentInclude & IconComponentInclude & CollageBarComponentInclude;
export type CollageItemEmits = EventClickEmits & {
    /** Triggered when image loads @keywords load, image */
    load: [
        image: ImageEventData
    ];
};
export interface CollageItemExpose extends EventClickExpose, ConstrExpose<HTMLElement, object> {
    /** Gets computed height factor @keywords height, factor */
    getHeight?(): number | undefined;
    /** Gets computed width factor @keywords width, factor */
    getWidth?(): number | undefined;
}
export interface CollageItemSlots extends CollageBarSlotsInclude {
}
export type CollageItemClasses = {
    /** Main root element class */
    main: ConstrClass;
    body: string;
    image: string;
    icon: string;
    collageBar: string;
};