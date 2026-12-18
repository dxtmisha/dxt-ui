// md5:e86e5c809e63f06dc07e018739bda298 true
import type { ConstrClass, NumberOrString, ConstrExpose } from '@dxtmisha/functional';
export type InputComponents = MaskComponentInclude & FieldComponentInclude;
export type InputEmits = FieldBasicEmits<NumberOrString>;
export interface InputExpose extends FieldBasicExpose, ConstrExpose<HTMLElement, object> {}
export interface InputSlots extends FieldSlotsInclude {}
export type InputClasses = {
    main: ConstrClass;
};