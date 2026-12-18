// md5:10e0dcaed0ec554279ff111496fa9622 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrItem, ConstrExpose } from '@dxtmisha/functional';
export type BulletItemComponents = {};
export type BulletItemEmits = {};
export interface BulletItemExpose extends ConstrExpose<HTMLLIElement, object> {}
export interface BulletItemSlots extends DescriptionSlots {
    /** Default slot for custom inline bullet content @keywords default, slot */
    default?(props: ConstrItem): VNode[];
}
export type BulletItemClasses = {
    main: ConstrClass;
};