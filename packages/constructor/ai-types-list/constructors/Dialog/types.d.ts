// md5:3e22eacd8f74828fc44bc02df54fa369 true
import type { ConstrClass } from '@dxtmisha/functional';

export type DialogComponents = ModalComponents & IconComponentInclude;

export type DialogEmits = ModalEmits & {
  /** Confirmation button click event. @keywords dialog ok confirm */
  ok: [];
  /** Close button click event. @keywords dialog close dismiss */
  close: [];
};

export interface DialogExpose extends ModalExpose {}

export interface DialogSlots extends ModalSlots, LabelAlternativeSlots, DescriptionSlots {}

/** CSS class names for dialog sub-elements. @keywords dialog classes styling */
export type DialogClasses = {
  main: ConstrClass;
  title: string;
  header: string;
  information: string;
  icon: string;
  label: string;
  description: string;
  body: string;
  footer: string;
};