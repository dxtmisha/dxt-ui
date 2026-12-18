// md5:3c2138ae50a2e986dabb1b78e67c2ff2 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ButtonComponents = IconComponentInclude & ProgressComponentInclude & RippleComponentInclude;
export type ButtonEmits = EventClickEmits;
export interface ButtonExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {}
export interface ButtonSlots extends LabelSlots {}
export type ButtonClasses = {
    main: ConstrClass;
    label: string;
    icon: string;
    trailing: string;
    loading: string;
};