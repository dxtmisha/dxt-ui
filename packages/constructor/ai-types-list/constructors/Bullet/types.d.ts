// md5:a8ae6d34f323bcf1b82d5174256d3e02 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected components required for Bullet to work. @keywords bullet components */
export type BulletComponents = BulletItemComponentInclude;
/** Available Bullet events. @keywords bullet events */
export type BulletEmits = {};
/** Available Bullet exposed properties and methods. @keywords bullet expose api */
export interface BulletExpose extends ConstrExpose<HTMLUListElement, object> {}
/** Available Bullet slots. @keywords bullet slots */
export interface BulletSlots {
    /** Default slot for custom bullet items. @keywords bullet item slot */
    default?(props?: Record<string, unknown>): any;
}
/** Available Bullet CSS classes. @keywords bullet classes */
export type BulletClasses = {
    /** Root element class. */
    main: ConstrClass;
    item: string;
};