// md5:211b6502bd4f63aced6e48d6744783de true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrItem } from '@dxtmisha/functional';
export type BulletItemComponents = {};
export type BulletItemEmits = {};
export interface BulletItemExpose {}
export interface BulletItemSlots extends DescriptionSlots {
    /** Default slot for custom inline bullet content @keywords slot, default, bullet */
    default?(props: ConstrItem): VNode[];
}
export type BulletItemClasses = {
    main: ConstrClass;
};