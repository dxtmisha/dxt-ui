// md5:8eaba9094388c11c2131b70d86b4a8cd true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TextareaComponents = FieldComponentInclude & TextareaAutosizeComponentInclude;
export type TextareaEmits = FieldBasicEmits;
export interface TextareaExpose extends FieldBasicExpose<string | undefined>, ConstrExpose<HTMLElement, object> {}
export interface TextareaSlots extends FieldSlotsInclude {}
export type TextareaClasses = {
    /** Root element class */
    main: ConstrClass;
};