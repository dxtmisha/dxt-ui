// md5:5259ff036ff73ffa563c74214d2f2188 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type MenuChipComponents = MenuComponentInclude & ChipComponentInclude;
export type MenuChipEmits = FieldBasicEmits;
export interface MenuChipExpose extends FieldBasicExpose, MenuExposeInclude, ConstrExpose<HTMLDivElement, object> {
}
export interface MenuChipSlots extends MenuSlotInclude {
    /** Custom trigger chip content slot @keywords slot, trigger, chip */
    default?(props: MenuControlItem): any;
}
export type MenuChipClasses = {
    main: ConstrClass;
    label: string;
    separator: string;
    selected: string;
};