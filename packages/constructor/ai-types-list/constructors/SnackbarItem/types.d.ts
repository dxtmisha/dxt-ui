// md5:add2a51e7d6d89ca258e0297cf29d660 true
import type { ConstrClass } from '@dxtmisha/functional';

/** Component dependencies for snackbar item. @keywords snackbar, components */
export type SnackbarItemComponents = IconComponentInclude & ButtonComponentInclude & ActionsComponentInclude;

/** Emitted events for snackbar item. @keywords snackbar, events, emits */
export type SnackbarItemEmits = ActionsEmitsInclude & EventClickEmits & {
  /** Event triggered when notification is closed. @keywords close, dismiss */
  close: [value: string | undefined];
};

export interface SnackbarItemExpose {}

/** Available template slots for snackbar item. @keywords snackbar, slots */
export interface SnackbarItemSlots extends LabelSlots, DescriptionSlots {
  /** Notification body content slot. @keywords body, content */
  body?(props: any): any;
}

/** CSS class names structure for snackbar item elements. @keywords snackbar, classes, styles */
export type SnackbarItemClasses = {
  /** Main root element classes. @keywords root, main */
  main: ConstrClass;
  tool: string;
  icon: string;
  trailing: string;
  context: string;
  label: string;
  description: string;
  body: string;
  button: string;
  close: string;
  actions: string;
};