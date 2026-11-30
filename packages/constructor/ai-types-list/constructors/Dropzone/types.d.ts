// md5:92aba4895574f2084a11356a6eaea7be true
import type { ConstrClass } from '@dxtmisha/functional';
export type DropzoneComponents = IconComponentInclude;
export type DropzoneEmits = FieldValueEmits<FileList | undefined> & ModelEmitsFiles;
export interface DropzoneExpose {
  /** Opens the file picker dialog. @keywords open file picker upload */
  open: () => void;
  /** Clears selected files. @keywords clear reset files */
  clear: () => void;
}
export interface DropzoneSlots extends LabelSlots, DescriptionSlots {}
export type DropzoneClasses = {
  main: ConstrClass;
  input: string;
};