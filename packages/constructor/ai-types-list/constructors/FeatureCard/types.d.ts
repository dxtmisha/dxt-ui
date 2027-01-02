// md5:962d48ac9d23ca091236dfeede38b3e8 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type FeatureCardComponents = ActionsComponentInclude & IconComponentInclude & ImageComponentInclude;
export type FeatureCardEmits = EventClickEmits & ActionsEmitsInclude & ImageEmitsInclude;
export interface FeatureCardExpose extends ConstrExpose<HTMLElement, object> {
}
/** Slots for the FeatureCard component. @keywords FeatureCard slots */
export interface FeatureCardSlots extends LabelAlternativeSlots, DescriptionSlots {
    /** Custom action buttons */
    actions?(): any;
    /** Extra content below the description */
    default?(): any;
    /** Custom icon or illustration */
    media?(): any;
}
/** CSS class groups for the FeatureCard component. @keywords FeatureCard classes */
export type FeatureCardClasses = {
    /** Root element classes */
    main: ConstrClass;
    media: string;
    body: string;
    label: string;
    link: string;
    description: string;
    extra: string;
    actions: string;
};