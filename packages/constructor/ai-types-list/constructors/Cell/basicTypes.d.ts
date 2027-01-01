// md5:e1927d8326d6415cdb70f03eed9e694a true
import type { ConstrBind } from '@dxtmisha/functional';
export type CellClassesSub = {
    /** Label element class. */
    label: string;
    /** Description element class. */
    description: string;
    /** Caption element class. */
    caption: string;
    /** Leading slot container class. */
    leading: string;
    /** Trailing element class. */
    trailing: string;
};
export type CellComponentInclude = {
    /** Cell component key. */
    cell?: object;
};
/** Available slots for Cell. @keywords cell slots leading trailing body */
export interface CellSlotsInclude extends LabelAlternativeSlots, DescriptionSlots, CaptionSlots {
    /** Slot for left-side elements. */
    leading?(props: CellClassesSub): any;
    /** Slot for right-side elements. */
    trailing?(props: CellClassesSub): any;
    /** Slot for main body content. */
    body?(props: CellClassesSub): any;
}
/** Props for including Cell with icon and trailing icon support. @keywords cell props include attrs */
export type CellPropsInclude<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic> = LabelProps & DescriptionProps & CaptionProps & IconTrailingPropsInclude<Icon> & {
    /** Additional attributes for the cell component. */
    cellAttrs?: ConstrBind<Cell>;
};