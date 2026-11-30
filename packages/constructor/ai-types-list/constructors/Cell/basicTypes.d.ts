// md5:adf3307a7a4445a2896d9b87bfeaa4fe true
/** CSS class names for Cell sub-elements. @keywords cell, classes, sub-elements */
export type CellClassesSub = {
    label: string;
    description: string;
    caption: string;
    trailing: string;
};
/** Component map for including Cell. @keywords cell, component, include */
export type CellComponentInclude = {
    cell?: object;
};
/** Slot definitions for Cell component. @keywords cell, slots */
export interface CellSlotsInclude extends LabelAlternativeSlots, DescriptionSlots, CaptionSlots {
    /** Trailing content slot. @keywords cell, trailing, slot */
    trailing?(props: CellClassesSub): any;
    /** Main body content slot. @keywords cell, body, slot */
    body?(props: CellClassesSub): any;
}