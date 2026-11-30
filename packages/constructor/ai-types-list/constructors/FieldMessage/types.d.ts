// md5:a5aa332de18a745ec6d4ee2f23a8eee2 true
import type { ConstrClass } from '@dxtmisha/functional';

export type FieldMessageComponents = FieldCounterComponentInclude;

export type FieldMessageEmits = {};

export interface FieldMessageExpose {}

export interface FieldMessageSlots {
  /** Helper message slot @keywords slot, helper, message */
  helper?(props: FieldMessageSlot): any;
  /** Warning message slot @keywords slot, warning, message */
  warning?(props: FieldMessageSlot): any;
  /** Validation error message slot @keywords slot, validation, error */
  validation?(props: FieldMessageSlot): any;
}

/** Component CSS subclass map @keywords classes, styling, subclass */
export type FieldMessageClasses = {
  main: ConstrClass;
  info: string;
  error: string;
  fieldCounter: string;
  warning: string;
};