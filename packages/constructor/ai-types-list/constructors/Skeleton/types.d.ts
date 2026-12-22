// md5:71820fc68540349ebb4e74bfe27570d7 true
/** Component keys required for skeleton operation. @keywords skeleton components dependencies */
export type SkeletonComponents = {};
/** Available skeleton events. @keywords skeleton emits events */
export type SkeletonEmits = {};
/** Skeleton exposed API with active state check. @keywords skeleton expose isActive */
export interface SkeletonExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Checks whether the skeleton is currently active. @keywords skeleton isActive active status */
    isActive(): boolean;
}
/** Available skeleton slots. @keywords skeleton slots default */
export interface SkeletonSlots {
    /** Default skeleton content slot. @keywords skeleton slot default content */
    default?(props: SkeletonClassesList): any;
}
/** Skeleton CSS class map. @keywords skeleton classes main */
export type SkeletonClasses = {
    /** Root element class. @keywords skeleton root class main */
    main: ConstrClass;
};