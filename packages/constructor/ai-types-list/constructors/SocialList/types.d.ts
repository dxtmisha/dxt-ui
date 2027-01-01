// md5:8d6305768eef9647d5e5d21c10f848ca true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected components required for work. @keywords socialList components include */
export type SocialListComponents = SocialItemComponentInclude;
/** Available events. @keywords socialList emits events */
export type SocialListEmits = {};
/** Available properties. @keywords socialList expose properties */
export interface SocialListExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots. @keywords socialList slots */
export interface SocialListSlots {
    /** Default slot. @keywords socialList default slot */
    default?(props?: Record<string, unknown>): any;
}
/** Subclass class names. @keywords socialList classes */
export type SocialListClasses = {
    /** Root element classes. @keywords socialList main root classes */
    main: ConstrClass;
    /** Item classes. @keywords socialList item classes */
    item: string;
};