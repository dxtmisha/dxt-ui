// md5:9e2e7e89740af9b2b388f679d0200d89 true
import type { ConstrClass, ConstrItem, ConstrExpose } from '@dxtmisha/functional';
export type BulletItemComponents = {};
export type BulletItemEmits = {};
export interface BulletItemExpose extends ConstrExpose<HTMLLIElement, object> {}
/** Slots for bullet item. @keywords bullet item slots default */
export interface BulletItemSlots extends DescriptionSlots {
    /** Default slot for custom inline bullet content. @keywords default slot content */
    default?(props: ConstrItem): any;
}
export type BulletItemClasses = {
    /** Main class. @keywords main class */
    main: ConstrClass;
};