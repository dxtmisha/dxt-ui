// md5:85e4ac171810b1d29d764b1af23aaa52 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SelectComponents = MenuComponentInclude & FieldComponentInclude & SelectValueComponentInclude;
export type SelectEmits = FieldBasicEmits;
export interface SelectExpose extends FieldBasicExpose, MenuExposeInclude, ConstrExpose<HTMLDivElement, object> {
}
export interface SelectSlots extends FieldSlotsInclude, MenuSlotInclude {
}
export type SelectClasses = {
    main: ConstrClass;
};