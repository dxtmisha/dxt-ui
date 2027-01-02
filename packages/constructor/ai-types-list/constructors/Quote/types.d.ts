// md5:6376af3c87e30ed3d5e88113b6fd82cd true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type QuoteComponents = ImageComponentInclude;
export type QuoteEmits = {};
export interface QuoteExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface QuoteSlots {
    /** Replaces the quote text. @keywords default slot quote text content */
    default?(props: Record<string, never>): any;
    /** Replaces the author and role. @keywords author slot role footer */
    author?(props: Record<string, never>): any;
}
/** Class keys of the quote component. @keywords classes main text footer image author role */
export type QuoteClasses = {
    /** Root element classes. @keywords main root class */
    main: ConstrClass;
    text: string;
    footer: string;
    image: string;
    author: string;
    role: string;
};