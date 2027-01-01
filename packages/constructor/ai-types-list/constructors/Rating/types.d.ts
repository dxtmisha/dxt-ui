// md5:0276155dac9d84c9bb953847490b785a true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type RatingComponents = IconComponentInclude;
export type RatingEmits = {};
export interface RatingExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Type describing available slots. @keywords rating slots content */
export interface RatingSlots {
    /** Content before the stars. */
    prefix?(props: RatingSlotData): any;
    /** Replaces one star. */
    item?(props: RatingStar): any;
    /** Replaces the numeric value. */
    value?(props: RatingSlotData): any;
    /** Replaces the number of reviews. */
    count?(props: RatingSlotData): any;
    /** Additional content at the end. */
    default?(props: RatingSlotData): any;
}
/** Type describing subclasses. @keywords rating classes */
export type RatingClasses = {
    /** Root element classes. */
    main: ConstrClass;
    prefix: string;
    list: string;
    item: string;
    value: string;
    count: string;
};