// md5:906a28a0b22036ae28204dfc6a3525d8 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TagComponents = IconComponentInclude;
/** Events emitted by the tag component. @keywords tag events emits */
export type TagEmits = {
    /** Emitted when the close button is clicked. @keywords close click event */
    close: [event: MouseEvent];
};
export interface TagExpose extends ConstrExpose<HTMLElement, object> {
}
/** Slots available in the tag component. @keywords tag slots */
export interface TagSlots {
    /** Default slot for label content. @keywords default label slot */
    default?(): any;
    /** Custom icon slot. @keywords icon slot */
    icon?(): any;
    /** Custom close button slot. @keywords close slot */
    close?(props: {
        close: (event: MouseEvent) => void;
    }): any;
}
/** CSS class names for tag component parts. @keywords tag classes styling */
export type TagClasses = {
    /** Root element classes. @keywords root main */
    main: ConstrClass;
    indicator: string;
    icon: string;
    label: string;
    close: string;
};