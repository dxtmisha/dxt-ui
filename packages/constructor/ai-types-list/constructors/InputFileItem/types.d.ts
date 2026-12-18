// md5:635898af2c47fb4b2d8f1e08db2ea880 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type InputFileItemComponents = ButtonComponentInclude & DialogComponentInclude & IconComponentInclude & ImageComponentInclude & ImageCropComponentInclude & ProgressComponentInclude;
export type InputFileItemEmits = {
    /** Crop event @keywords crop, image */
    crop: [file?: FieldFileValue];
    /** Delete event @keywords delete, remove */
    delete: [file?: FieldFileValue];
    /** Retry event @keywords retry, upload */
    retry: [file?: FieldFileValue];
};
export interface InputFileItemExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the attached file instance @keywords file, getter */
    getFile: () => File | undefined;
    /** Returns the current file item status @keywords status, getter */
    getStatus: () => InputFileItemStatusType;
    /** Returns the current crop area coordinates @keywords crop, coordinates, getter */
    getCrop: () => CropAreaCoordinator | undefined;
    /** Triggers the file item delete action @keywords delete, remove */
    delete: () => void;
    /** Triggers the file item retry action @keywords retry, upload */
    retry: () => void;
}
export interface InputFileItemSlots {
    /** Default content slot @keywords slot, default */
    default?(props: any): any;
    /** File thumbnail slot @keywords slot, thumbnail, preview */
    thumbnail?(props: any): any;
    /** Item action buttons slot @keywords slot, actions */
    actions?(props: any): any;
}
export type InputFileItemClasses = {
    main: ConstrClass;
    thumbnail: string;
    body: string;
    label: string;
    caption: string;
    progress: string;
    actions: string;
    buttonCrop: string;
    buttonDelete: string;
    buttonRetry: string;
};