// md5:3ed4d44af7975479d10789b4ac8cac00 true
import type { ConstrClass } from '@dxtmisha/functional';

export type CellComponents = IconComponentInclude & ProgressComponentInclude & RippleComponentInclude;

export type CellEmits = EventClickEmits;

export interface CellExpose extends EventClickExpose {}

/** Available slots for the Cell component. @keywords cell slots */
export interface CellSlots extends LabelSlots, DescriptionSlots, CaptionSlots {
  /** Additional content slot on the right side. @keywords trailing slot */
  trailing?(props: CellClassesSub): any;
  /** Main body content slot. @keywords body slot */
  body?(props: CellClassesSub): any;
}

/** CSS class list mapping for Cell component sub-elements. @keywords cell classes */
export type CellClasses = {
  main: ConstrClass;
  context: string;
  contextTrailing: string;
  label: string;
  description: string;
  caption: string;
  icon: string;
  trailing: string;
  body: string;
  loading: string;
};