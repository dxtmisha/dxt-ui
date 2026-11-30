// md5:6162cd81e29812122fb715df3e44babc true
import type { ConstrClass } from '@dxtmisha/functional';

export type MenuChipComponents = MenuComponentInclude & ChipComponentInclude;
export type MenuChipEmits = FieldBasicEmits;
export interface MenuChipExpose extends FieldBasicExpose, MenuExposeInclude {}
export interface MenuChipSlots extends MenuSlotInclude {
  /** Custom trigger chip content slot. @keywords slot, trigger, chip */
  default?(props: MenuControlItem): any;
}
export type MenuChipClasses = {
  main: ConstrClass;
  label: string;
  separator: string;
  selected: string;
};