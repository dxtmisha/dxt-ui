// md5:6f410e1dcdafaa195dfea7d841df1593 true
import { type ConstrClass } from '@dxtmisha/functional';
export type ImageComponents = {};
export type ImageEmits = {
    /** Emitted when the image source loads, including browser-selected responsive candidates @keywords load event image source responsive */
    load: [image: ImageEventData];
};
export type ImageExpose = {
    /** Returns the current image type @keywords getType image type */
    getType: () => ImageTypeItem;
    /** Returns data for the current source, including the loaded responsive candidate @keywords getData image source responsive */
    getData: () => ImageEventItem;
};
export interface ImageSlots {}
export type ImageClasses = {
    /** Root element classes */
    main: ConstrClass;
};