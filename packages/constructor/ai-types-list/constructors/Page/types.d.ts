// md5:0fb1533a33e57dcf37a2d5295a4644c5 true
import type { ConstrClass } from '@dxtmisha/functional';

export type PageComponents = BlockComponents;
export type PageEmits = BlockEmits;
export interface PageExpose extends BlockExpose {}
export interface PageSlots extends BlockSlots {}

/** Page class names structure. @keywords page, classes, styles */
export type PageClasses = {
    main: ConstrClass;
    headline: string;
    header: string;
    description: string;
    body: string;
};