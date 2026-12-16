// md5:fc40a7381e6a9ee89d034d4cfdfb13b7 true
import type { ConstrBind } from '@dxtmisha/functional';
export type CellClassesSub = {
    label: string;
    description: string;
    caption: string;
    trailing: string;
};
export type CellComponentInclude = {
    cell?: object;
};
/** Available slots for Cell @keywords cell, slots */
export interface CellSlotsInclude extends LabelAlternativeSlots, DescriptionSlots, CaptionSlots {
    /** Right-side slot */
    trailing?(props: CellClassesSub): any;
    /** Main body content slot */
    body?(props: CellClassesSub): any;
}
/** Properties for including Cell @keywords cell, props */
export type CellPropsInclude<Icon extends IconPropsBasic = IconPropsBasic, Cell extends CellPropsBasic = CellPropsBasic> = LabelProps & DescriptionProps & CaptionProps & IconTrailingPropsInclude<Icon> & {
    /** Additional cell attributes */
    cellAttrs?: ConstrBind<Cell>;
};