// md5:7b015ff5e2f198bbfc298e08f43c3361 true
import type { ConstrClass } from '@dxtmisha/functional';

export type DrawerComponents = ModalComponents;
export type DrawerEmits = ModalEmits;
export interface DrawerExpose extends ModalExpose {}
export interface DrawerSlots extends ModalSlots {}
/** Drawer CSS classes map. @keywords drawer classes styling */
export type DrawerClasses = {
  /** Root element classes. @keywords main root */
  main: ConstrClass;
  title: string;
  header: string;
  body: string;
  footer: string;
};