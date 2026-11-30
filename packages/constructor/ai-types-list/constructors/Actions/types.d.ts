// md5:a94aeceb4fe461bc712b97f912448747 true
import type { ConstrClass } from '@dxtmisha/functional';

export type ActionsComponents = ButtonComponentInclude;
export type ActionsEmits = EventClickEmits;
export interface ActionsExpose {}

export interface ActionsSlots {
  /** Slot for the main list of actions. @keywords default, slot, actions */
  default?(props: any): any;
  /** Slot for the secondary list of actions. @keywords secondary, slot, actions */
  secondary?(props: any): any;
}

export type ActionsClasses = {
  main: ConstrClass;
  item: string;
  list: string;
  secondary: string;
  spacer: string;
};