// md5:42ceef2202f11a06837bd3cd0b27e299 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ContainerComponents = {};
export type ContainerEmits = {};
export interface ContainerExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface ContainerSlots {
    /** Default slot @keywords slot, default */
    default?(props?: Record<string, unknown>): VNode[];
}
export type ContainerClasses = {
    main: ConstrClass;
};