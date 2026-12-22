// md5:5439d41d6a72c357581dcc86faeda5fb true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type GridComponents = {};
export type GridEmits = {};
export interface GridExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface GridSlots {
    /** Default grid content slot. @keywords grid default slot content */
    default?(props?: Record<string, unknown>): any;
}
export type GridClasses = {
    /** Main grid class. @keywords grid main class */
    main: ConstrClass;
};