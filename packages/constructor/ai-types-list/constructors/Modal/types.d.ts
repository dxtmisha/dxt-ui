// md5:44189040ca9dc58ba2cbb7cc2324c3c0 true
import type { ConstrClass } from '@dxtmisha/functional';

/** Component inclusions required for modal operation. @keywords modal, components */
export type ModalComponents = WindowComponentInclude & BarsComponentInclude & ActionsComponentInclude;

/** Modal event declarations. @keywords modal, emits, events */
export type ModalEmits = WindowEmitsInclude & BarsEmitsInclude & ActionsEmitsInclude & ModelEmitsOpen;

/** Exposed public properties and methods for modal. @keywords modal, expose */
export interface ModalExpose extends WindowExposeInclude {}

/** Slot definitions for modal template composition. @keywords modal, slots */
export interface ModalSlots extends WindowSlots {
  /** Slot for the modal header. @keywords modal, header, slot */
  header?(props: WindowControlItem): any;
}

/** Class names for modal styling and elements. @keywords modal, classes */
export type ModalClasses = {
  main: ConstrClass;
  title: string;
  header: string;
  body: string;
  footer: string;
};