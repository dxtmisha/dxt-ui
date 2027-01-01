// md5:d6f438619edc088fb9ed28c1e5df9cf7 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CellComponents = IconComponentInclude & ProgressComponentInclude & RippleComponentInclude;
export type CellEmits = EventClickEmits;
export interface CellExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {}
/** Available slots for cell content sections. @keywords cell slots leading trailing body */
export interface CellSlots extends LabelSlots, DescriptionSlots, CaptionSlots {
    /** Slot for additional content on the left side. @keywords leading left slot */
    leading?(props: CellClassesSub): any;
    /** Slot for additional content on the right side. @keywords trailing right slot */
    trailing?(props: CellClassesSub): any;
    /** Slot for the main body content. @keywords body main slot */
    body?(props: CellClassesSub): any;
}
/** CSS class names for cell sub-elements. @keywords cell classes mapping */
export type CellClasses = {
    main: ConstrClass;
    contextLeading: string;
    context: string;
    contextTrailing: string;
    label: string;
    description: string;
    caption: string;
    icon: string;
    trailing: string;
    body: string;
    loading: string;
};