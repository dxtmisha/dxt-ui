// md5:3403ceb8d18475f03a6f4012e4339c88 true
import type { ConstrClass } from '@dxtmisha/functional';

export type MenuButtonComponents = MenuComponentInclude & ButtonComponentInclude;
export type MenuButtonEmits = FieldBasicEmits;
export interface MenuButtonExpose extends FieldBasicExpose, MenuExposeInclude {}
export interface MenuButtonSlots extends MenuSlotInclude {
  /** Custom trigger button content slot. @keywords trigger, slot */
  default?(props: MenuControlItem): any;
}
export type MenuButtonClasses = {
  main: ConstrClass;
  label: string;
  separator: string;
  selected: string;
};