// md5:32b3bb4ed83b7bb56905b2c14010e69a true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SnippetComponents = ButtonComponentInclude;
export type SnippetEmits = {
    /** Emitted after the value is copied to the clipboard @keywords copy clipboard event */
    copy: [value: string];
};
export interface SnippetExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Copies the value to the clipboard @keywords copy clipboard action */
    copy(): Promise<void>;
}
export interface SnippetSlots {
    /** Custom presentation of the value, e.g. highlighted code @keywords slot default highlight */
    default?(props: SnippetSlotData): any;
}
export type SnippetClasses = {
    /** Root element classes @keywords classes root main */
    main: ConstrClass;
    content: string;
    button: string;
    status: string;
};