// md5:81d28f8673c3cda5407f0e9d1a7f1bb1 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type FieldComponents = IconComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude & ProgressComponentInclude;
export type FieldEmits = EventClickEmits;
export interface FieldExpose extends ConstrExpose<HTMLLabelElement, object> {}
/** Available slots for the Field component. @keywords field, slots */
export interface FieldSlots extends CaptionSlots, PrefixSlots, SuffixSlots, FieldLabelSlotsInclude {
    /** Slot for displaying content before the input area. @keywords slot, leading */
    leading?(props: FieldControl): any;
    /** Slot for displaying content after the input area. @keywords slot, trailing */
    trailing?(props: FieldControl): any;
    /** Default slot for the input element. @keywords slot, default */
    default?(props: FieldControl): any;
}
/** CSS class names map for Field component elements. @keywords field, classes, styles */
export type FieldClasses = {
    main: ConstrClass;
    body: string;
    bodyInput: string;
    bodyTitle: string;
    bodyTitleLabel: string;
    bodyTitleLabelText: string;
    bodyScoreboard: string;
    bodyScoreboardLeft: string;
    bodyScoreboardRight: string;
    bodyScoreboardSpace: string;
    bodyScoreboardInput: string;
    bodyBorder: string;
    required: string;
};