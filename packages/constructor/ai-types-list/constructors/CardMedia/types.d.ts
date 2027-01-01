// md5:82e7e18d1f1ce3b8cb8eebea78b572d0 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CardMediaComponents = ActionsComponentInclude & BadgeComponentInclude & CarouselComponentInclude & ImageComponentInclude;
export type CardMediaEmits = ActionsEmitsInclude & ImageEmitsInclude;
export interface CardMediaExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for CardMedia. @keywords CardMedia slots */
export interface CardMediaSlots {
    /** Replaces the image or carousel. @keywords CardMedia default slot media image carousel */
    default?(props: CardMediaSlotData): any;
    /** Replaces the badges. @keywords CardMedia badges slot */
    badges?(props: CardMediaSlotData): any;
    /** Replaces the action buttons. @keywords CardMedia actions slot buttons */
    actions?(props: CardMediaSlotData): any;
    /** Buttons in the bottom corner. @keywords CardMedia bottomActions slot buttons */
    bottomActions?(props: CardMediaSlotData): any;
    /** Content over the bottom of the media. @keywords CardMedia overlay slot media */
    overlay?(props: CardMediaSlotData): any;
}
/** CSS class names for CardMedia. @keywords CardMedia classes */
export type CardMediaClasses = {
    /** Root element classes. @keywords CardMedia main classes */
    main: ConstrClass;
    body: string;
    badges: string;
    actions: string;
    bottomActions: string;
    overlay: string;
    bottom: string;
};