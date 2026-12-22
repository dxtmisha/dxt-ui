// md5:52714867cfa779d5b98c63ea385efa0d true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type FieldComponents = IconComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude & ProgressComponentInclude;
export type FieldEmits = EventClickEmits;
export interface FieldExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for placing content around the field input. @keywords field slots leading trailing default */
export interface FieldSlots extends CaptionSlots, PrefixSlots, SuffixSlots, FieldLabelSlotsInclude {
    /** Content displayed before the input area. @keywords leading prefix before content */
    leading?(props: FieldControl): any;
    /** Content displayed after the input area. @keywords trailing suffix after content */
    trailing?(props: FieldControl): any;
    /** Default slot for the input element. @keywords default input content slot */
    default?(props: FieldControl): any;
}
/** CSS class mappings for field sub-elements. @keywords field classes styles selectors */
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