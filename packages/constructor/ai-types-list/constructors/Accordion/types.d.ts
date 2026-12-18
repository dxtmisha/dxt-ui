// md5:2a9d4fbb8054af960df52d7edcc076d3 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type AccordionComponents = CellComponentInclude & MotionTransformComponentInclude;
export type AccordionEmits = EventClickEmits & MotionTransformEmitsInclude & ModelEmitsOpen;
export interface AccordionExpose extends MotionTransformExposeInclude, ConstrExpose<HTMLDivElement, object> {}
export interface AccordionSlots extends CellSlotsInclude {
    /** Main expandable content of the accordion */
    default?(props: MotionTransformControlItem): any;
}
export type AccordionClasses = {
    main: ConstrClass;
    head: string;
    body: string;
};