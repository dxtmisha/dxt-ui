// md5:008f452186fa4df536219b84bef288b1 true
import type { ConstrClass } from '@dxtmisha/functional';

export type CollageBarComponents = ButtonComponentInclude;
export type CollageBarEmits = EventClickEmits;
export interface CollageBarExpose extends EventClickExpose {}

export interface CollageBarSlots extends LabelSlots, DescriptionSlots {
  /** Slot for body content. @keywords slot, body */
  body?(props: any): any;
  /** Slot for trailing element. @keywords slot, trailing */
  trailing?(props: any): any;
}

export type CollageBarClasses = {
  /** Root element class. */
  main: ConstrClass;
  context: string;
  label: string;
  description: string;
  button: string;
};