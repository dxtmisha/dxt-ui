// md5:75e6c80c35072ea8fe1921d056bb6dba true
import type { ConstrClass } from '@dxtmisha/functional';

/** Required subcomponent dependencies for Field. @keywords field components */
export type FieldComponents = IconComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude & ProgressComponentInclude;

export type FieldEmits = EventClickEmits;

export interface FieldExpose {}

/** Template slot definitions for Field. @keywords field slots */
export interface FieldSlots extends CaptionSlots, PrefixSlots, SuffixSlots, FieldLabelSlotsInclude {
  /** Renders content preceding the input area. @keywords leading slot */
  leading?(props: FieldControl): any;
  /** Renders content following the input area. @keywords trailing slot */
  trailing?(props: FieldControl): any;
  /** Main slot for custom input elements. @keywords default slot */
  default?(props: FieldControl): any;
}

/** Class mapping for Field component elements. @keywords field classes */
export type FieldClasses = {
  main: ConstrClass;
  body: string;
  bodyInput: string;
  bodyTitle: string;
  bodyTitleLabel: string;
  bodyTitleLabelText: string;
  bodyScoreboard: string;
  bodyScoreboardLeft: string;
  bodyScoreboardRight: string;
  bodyScoreboardSpace: string;
  bodyScoreboardInput: string;
  bodyBorder: string;
  required: string;
};