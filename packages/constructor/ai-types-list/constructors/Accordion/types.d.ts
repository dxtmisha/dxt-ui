// md5:4aa4bc746333580ce58485e9258e41f5 true
import type { ConstrClass } from '@dxtmisha/functional';

export type AccordionComponents = CellComponentInclude & MotionTransformComponentInclude;
export type AccordionEmits = EventClickEmits & MotionTransformEmitsInclude & ModelEmitsOpen;
export interface AccordionExpose extends MotionTransformExposeInclude {}
export interface AccordionSlots extends CellSlotsInclude {
  /** Main expandable content. @keywords accordion, slot, content */
  default?(props: MotionTransformControlItem): any;
}
export type AccordionClasses = {
  main: ConstrClass;
  head: string;
  body: string;
};