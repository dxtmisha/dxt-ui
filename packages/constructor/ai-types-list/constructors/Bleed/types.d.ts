// md5:a33439132d6576e9cdd04862ad676ecb true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type BleedComponents = {};
export type BleedEmits = {};
export interface BleedExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface BleedSlots {
    /** Default bleed content slot @keywords slot, default, bleed */
    default?(props?: Record<string, unknown>): VNode[];
}
export type BleedClasses = {
    main: ConstrClass;
};