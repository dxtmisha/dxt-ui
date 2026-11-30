// md5:46bf32c2ba6b29d01767e9c1613fd392 true
import type { ConstrClass } from '@dxtmisha/functional';

export type TextareaAutosizeComponents = {};

export type TextareaAutosizeEmits = {
  input: [event: InputEvent];
};

export interface TextareaAutosizeExpose {
  /** Returns the current textarea value. @keywords textarea, value, getter */
  getValue(): string;
}

export interface TextareaAutosizeSlots {}

export type TextareaAutosizeClasses = {
  main: ConstrClass;
  clone: string;
};