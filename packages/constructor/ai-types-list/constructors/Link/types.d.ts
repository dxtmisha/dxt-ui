// md5:b1e0a93274a4b20e32427925db042d4b true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type LinkComponents = IconComponentInclude;
export type LinkEmits = EventClickEmits;
export interface LinkExpose extends EventClickExpose, ConstrExpose<HTMLAnchorElement, object> {}
export interface LinkSlots extends LabelSlots {}
export type LinkClasses = {
    main: ConstrClass;
    label: string;
    icon: string;
    trailing: string;
};