// md5:190c2e25646b45963594a2722f6e94b0 true
import { type ConstrClass } from '@dxtmisha/functional';

/** Components required for alert functionality. @keywords alert, components */
export type AlertComponents = IconComponentInclude & ButtonComponentInclude & ActionsComponentInclude & AlertLinkComponentInclude;

/** Alert event emissions. @keywords alert, emits, events */
export type AlertEmits = AlertLinkEmitsInclude & ActionsEmitsInclude & EventClickEmits & {
  /** Triggered after close transition finishes. @keywords close, transition */
  close: [];
};

export interface AlertExpose {}

/** Available alert template slots. @keywords alert, slots */
export interface AlertSlots extends LabelSlots, DescriptionSlots {
  /** Trailing content slot. @keywords trailing, slot */
  trailing?(props: any): any;
  /** Body content slot. @keywords body, slot */
  body?(props: any): any;
}

/** CSS class names for alert sub-elements. @keywords alert, classes, styling */
export type AlertClasses = {
  main: ConstrClass;
  icon: string;
  trailing: string;
  context: string;
  label: string;
  description: string;
  body: string;
  button: string;
  buttons: string;
  buttonClose: string;
  links: string;
  linksItem: string;
  actions: string;
};