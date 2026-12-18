// md5:fd3be40a5b11610f57d103dd38be326c true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type BulletComponents = BulletItemComponentInclude;
export type BulletEmits = {};
export interface BulletExpose extends ConstrExpose<HTMLUListElement, object> {}
/** Available slots for the Bullet component @keywords slots, bullet */
export interface BulletSlots {
    /** Default slot for custom bullet items */
    default?(props?: Record<string, unknown>): VNode[];
}
/** Class definitions for the Bullet component @keywords classes, styles */
export type BulletClasses = {
    /** Root element class */
    main: ConstrClass;
    item: string;
};