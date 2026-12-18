// md5:2006f2a95892aa113287db02e57d1060 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ActionsComponents = ButtonComponentInclude;
export type ActionsEmits = EventClickEmits;
export interface ActionsExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for the Actions component @keywords actions, slots */
export interface ActionsSlots {
    /** Main actions list slot @keywords default, actions */
    default?(props: any): any;
    /** Secondary actions list slot @keywords secondary, actions */
    secondary?(props: any): any;
}
export type ActionsClasses = {
    main: ConstrClass;
    item: string;
    list: string;
    secondary: string;
    spacer: string;
};