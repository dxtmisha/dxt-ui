// md5:7ef105f6ee937ea0d9e9adec2e706e96 true
export type HeroComponents = ActionsComponentInclude & ImageComponentInclude;
export type HeroEmits = ActionsEmitsInclude & ImageEmitsInclude;
export interface HeroExpose extends ConstrExpose<HTMLElement, object> {}
/** Available slots for the Hero component. @keywords hero slots actions default headline media */
export interface HeroSlots extends LabelAlternativeSlots, DescriptionSlots {
    /** Custom action buttons. @keywords actions buttons */
    actions?(): any;
    /** Extra content between description and buttons. @keywords default content */
    default?(): any;
    /** Short text above the title. @keywords headline title */
    headline?(): any;
    /** Custom media: video, carousel, or illustration. @keywords media video carousel image */
    media?(): any;
}
/** Class names for the Hero component elements. @keywords hero classes */
export type HeroClasses = {
    /** Root element classes. @keywords main root */
    main: ConstrClass;
    body: string;
    headline: string;
    label: string;
    description: string;
    extra: string;
    actions: string;
    media: string;
};