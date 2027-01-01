// md5:3f0332ea32a34a13f55adf313a30776e true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required for the result. @keywords result components connected */
export type ResultComponents = ActionsComponentInclude & IconComponentInclude & ImageComponentInclude;
/** Available events for the result. @keywords result emits events */
export type ResultEmits = ActionsEmitsInclude & ImageEmitsInclude;
/** Exposed properties for the result. @keywords result expose properties */
export interface ResultExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for the result. @keywords result slots */
export interface ResultSlots extends LabelAlternativeSlots, DescriptionSlots {
    /** Extra summary content slot below description. */
    default?(): any;
    /** Custom icon slot. */
    icon?(): any;
    /** Custom image slot. */
    image?(): any;
    /** Custom subtitle slot. */
    subtitle?(): any;
    /** Custom actions slot. */
    actions?(): any;
}
/** CSS classes for the result. @keywords result classes */
export type ResultClasses = {
    /** Root element classes. */
    main: ConstrClass;
    media: string;
    icon: string;
    image: string;
    header: string;
    label: string;
    subtitle: string;
    description: string;
    extra: string;
    actions: string;
};