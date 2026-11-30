// md5:1e623a1c6742c0afc7b287ba3d117c79 true
import type { ConstrClass } from '@dxtmisha/functional';

export type CropAreaComponents = {};

export type CropAreaEmits = ModelEmits<CropAreaCoordinator> & CropAreaEmitsInclude;

export interface CropAreaExpose {
    /** Returns current coordinator array [top, right, bottom, left] @keywords get, coordinator, coordinates */
    get: () => CropAreaCoordinator;
    /** Sets coordinator values @keywords set, coordinator, coordinates */
    set: (coordinator: CropAreaCoordinator) => void;
    /** Resets coordinator values to defaults @keywords reset, coordinator, defaults */
    reset: () => void;
}

export interface CropAreaSlots {}

export type CropAreaClasses = {
    main: ConstrClass;
    left: string;
    center: string;
    right: string;
    crop: string;
    move: string;
};