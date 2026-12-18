// md5:1191bf299f0bc1d6868306d3bb386643 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type MenuButtonComponents = MenuComponentInclude & ButtonComponentInclude;
export type MenuButtonEmits = FieldBasicEmits;
export interface MenuButtonExpose extends FieldBasicExpose, MenuExposeInclude, ConstrExpose<HTMLDivElement, object> {}
export interface MenuButtonSlots extends MenuSlotInclude {
    /** Custom trigger button content slot @keywords slot, trigger, button, content */
    default?(props: MenuControlItem): any;
}
export type MenuButtonClasses = {
    main: ConstrClass;
    label: string;
    separator: string;
    selected: string;
};