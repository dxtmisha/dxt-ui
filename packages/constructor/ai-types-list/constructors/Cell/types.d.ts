// md5:bef2ae398580ddea4a966729d0b6c89e true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CellComponents = IconComponentInclude & ProgressComponentInclude & RippleComponentInclude;
export type CellEmits = EventClickEmits;
export interface CellExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {
}
export interface CellSlots extends LabelSlots, DescriptionSlots, CaptionSlots {
    /** Slot for right-side additional content @keywords cell, trailing, slot */
    trailing?(props: CellClassesSub): any;
    /** Slot for main body content @keywords cell, body, slot */
    body?(props: CellClassesSub): any;
}
export type CellClasses = {
    main: ConstrClass;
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