// md5:0ecd0fd2a4f8607a3bc99ab6f105451b true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type HeaderComponents = IconComponentInclude;
export type HeaderEmits = {};
export interface HeaderExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface HeaderSlots extends LabelSlots, CaptionSlots {
    /** Slot for trailing content */
    trailing?(props?: Record<string, unknown>): VNode[];
}
export type HeaderClasses = {
    /** Root element class */
    main: ConstrClass;
    label: string;
    caption: string;
    icon: string;
    space: string;
};