// md5:6b62466042cfe64a6fbc49dfc125dfe2 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CropAreaComponents = {};
export type CropAreaEmits = ModelEmits<CropAreaCoordinator> & CropAreaEmitsInclude;
/** Exposed crop area API @keywords crop, area, coordinator, expose */
export interface CropAreaExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Get current coordinator array [top, right, bottom, left] @keywords get, coordinator */
    get: () => CropAreaCoordinator;
    /** Set coordinator values @keywords set, coordinator */
    set: (coordinator: CropAreaCoordinator) => void;
    /** Reset coordinator values to defaults @keywords reset, coordinator */
    reset: () => void;
}
export interface CropAreaSlots {
}
export type CropAreaClasses = {
    main: ConstrClass;
    left: string;
    center: string;
    right: string;
    crop: string;
    move: string;
};