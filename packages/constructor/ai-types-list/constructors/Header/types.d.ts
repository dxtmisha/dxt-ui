// md5:c93298a4f2e26fbfd9f2b17d1dcf673e true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type HeaderComponents = IconComponentInclude;
export type HeaderEmits = {};
export interface HeaderExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots. @keywords slots header trailing */
export interface HeaderSlots extends LabelSlots, CaptionSlots {
    /** Trailing content slot. @keywords trailing slot */
    trailing?(props?: Record<string, unknown>): any;
}
/** Class names for header sub-elements. @keywords classes header */
export type HeaderClasses = {
    main: ConstrClass;
    label: string;
    caption: string;
    icon: string;
    space: string;
};