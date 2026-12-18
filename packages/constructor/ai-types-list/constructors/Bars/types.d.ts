// md5:9a57f1f49504c025cf36a446234b13e5 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type BarsComponents = ButtonComponentInclude;
export type BarsEmits = EventClickEmits & {
    /** Updates action mode status */
    'update:action': [value: boolean];
    /** Updates action mode model status */
    'update:modelAction': [value: boolean];
};
export interface BarsExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface BarsSlots extends LabelSlots, DescriptionSlots {
    /** Slot for displaying a list of buttons */
    bars?(props: any): any;
    /** Slot for displaying a list of buttons in action mode */
    actionBars?(props: any): any;
}
export type BarsClasses = {
    main: ConstrClass;
    context: string;
    label: string;
    description: string;
};