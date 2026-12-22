// md5:ba27054e6609719f9e974067c01483d3 true
export type PlaceholderComponents = ImageComponentInclude & ActionsComponentInclude;
export type PlaceholderEmits = ImageEmitsInclude & ActionsEmitsInclude;
export interface PlaceholderExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Slot contract exposing label, description, and a context slot inserted between description and actions. @keywords slots context placeholder */
export interface PlaceholderSlots extends LabelSlots, DescriptionSlots {
    /** Context slot rendered between description and actions. @keywords context slot */
    context?(props?: Record<string, unknown>): any;
}
/** CSS class map for placeholder sub-elements. @keywords classes placeholder styles */
export type PlaceholderClasses = {
    main: ConstrClass;
    image: string;
    label: string;
    description: string;
    actions: string;
};